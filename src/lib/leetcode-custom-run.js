const preview = 'wasi_snapshot_preview1';
const decoder = new TextDecoder('utf-8',{fatal:true});
const encoder = new TextEncoder();

function writeValue(view, offset, type, value) {
  const integer = number => {
    view.setInt32(offset,number,true);
    offset += 4;
  };
  if (type === 'int' || type === 'char') integer(type === 'char' ? value.charCodeAt(0) : value);
  else if (type === 'text') {
    const bytes = encoder.encode(value);
    integer(bytes.length);
    new Uint8Array(view.buffer,offset,bytes.length).set(bytes);
    offset += bytes.length;
  } else {
    integer(value.length);
    const element = {list:'int',words:'text',matrix:'list',binaryMatrix:'binaryRow',binaryRow:'char'}[type];
    for (const item of value) offset = writeValue(view,offset,element,item);
  }
  return offset;
}

export async function createReplayEngine(binary) {
  let wasm, frames, priorState, recorded;
  const invalidFd = () => 8;
  const imports = {
    trace:{emit(event,line,ptr,size) {
      const snapshot = decoder.decode(new Uint8Array(wasm.memory.buffer,ptr,size));
      if (line) {
        recorded++;
        if (line === frames.at(-1)?.[1] && snapshot === priorState) return;
      }
      priorState = snapshot;
      frames.push([event,line,JSON.parse(snapshot)]);
    }},
    [preview]:{
      environ_sizes_get(count,size) {
        const view = new DataView(wasm.memory.buffer);
        view.setUint32(count,0,true);
        view.setUint32(size,0,true);
        return 0;
      },
      environ_get: () => 0,
      fd_close:invalidFd, fd_prestat_get:invalidFd, fd_prestat_dir_name:invalidFd,
      fd_seek:invalidFd, fd_write:invalidFd,
      proc_exit(code) { throw new Error('C++ replay stopped with code '+code); },
    },
  };
  const {instance} = await WebAssembly.instantiate(binary,imports);
  wasm = instance.exports;
  wasm._initialize();
  return (id,params,values) => {
    const input = new DataView(new ArrayBuffer(8192));
    let size = 0;
    params.forEach(({type},index) => { size = writeValue(input,size,type,values[index]); });
    new Uint8Array(wasm.memory.buffer,wasm.input_buffer(),size).set(new Uint8Array(input.buffer,0,size));
    frames = [];
    recorded = 0;
    const events = wasm.run(id,size,1);
    const sampled = events > recorded;
    if (sampled) {
      frames = [];
      wasm.run(id,size,Math.ceil(events/recorded));
    }
    const result = frames.at(-1);
    if (!result || result[1] !== 0) throw new Error('No result from C++ replay');
    result[3] = sampled
      ? ['执行完成 · 长用例在整个执行过程中等间隔采样。','Execution complete · the long replay samples at regular intervals.']
      : ['执行完成 · 最终结果','Execution complete · final result'];
    return {frames,total:events,sampled};
  };
}
