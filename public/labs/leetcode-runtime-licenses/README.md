# LeetCode replay runtime licenses

GameDevXLib builds its browser replay module with [WASI SDK 30](https://github.com/WebAssembly/wasi-sdk/releases/tag/wasi-sdk-30). The embedded runtime components come from the SDK's pinned revisions.

| Component | Pinned source | License copy |
| --- | --- | --- |
| LLVM libc++ | [222fc11f2b8f25f6a0f4976272ef1bb7bf49521d](https://github.com/llvm/llvm-project/tree/222fc11f2b8f25f6a0f4976272ef1bb7bf49521d/libcxx) | [libcxx.txt](libcxx.txt) |
| LLVM libc++abi | [222fc11f2b8f25f6a0f4976272ef1bb7bf49521d](https://github.com/llvm/llvm-project/tree/222fc11f2b8f25f6a0f4976272ef1bb7bf49521d/libcxxabi) | [libcxxabi.txt](libcxxabi.txt) |
| LLVM compiler-rt | [222fc11f2b8f25f6a0f4976272ef1bb7bf49521d](https://github.com/llvm/llvm-project/tree/222fc11f2b8f25f6a0f4976272ef1bb7bf49521d/compiler-rt) | [compiler-rt.txt](compiler-rt.txt) |
| wasi-libc | [ec0effd769df5f05b647216578bcf5d3b5449725](https://github.com/WebAssembly/wasi-libc/tree/ec0effd769df5f05b647216578bcf5d3b5449725) | [wasi-libc.txt](wasi-libc.txt) |

The wasi-libc package includes license texts for [Apache with LLVM exceptions](wasi-libc-Apache-LLVM.txt), [Apache 2.0](wasi-libc-Apache.txt) and [MIT](wasi-libc-MIT.txt), alongside notices for [dlmalloc](dlmalloc.txt), [cloudlibc](cloudlibc.txt), [musl](musl.txt) and [musl-fts](musl-fts.txt).
