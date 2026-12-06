import manifest from './leetcode-custom-manifest.json';
import { validateInputs } from './leetcode-custom-input.js';
import { createReplayEngine } from './leetcode-custom-run.js';

let engine;
self.addEventListener('message',async ({data:{id,values,url}}) => {
  try {
    const {params} = manifest.cases[id];
    if (validateInputs(id,params,values)) throw new Error('Invalid input');
    const binaryUrl = new URL(url,self.location.origin);
    if (binaryUrl.origin !== self.location.origin || !binaryUrl.pathname.endsWith('/labs/leetcode-custom.wasm')) {
      throw new Error('Invalid replay module');
    }
    engine ??= fetch(binaryUrl).then(response => {
      if (!response.ok) throw new Error('Replay module unavailable');
      return response.arrayBuffer();
    }).then(createReplayEngine);
    self.postMessage({trace:(await engine)(id,params,values)});
  } catch {
    engine = undefined;
    self.postMessage({failed:true});
  }
});
