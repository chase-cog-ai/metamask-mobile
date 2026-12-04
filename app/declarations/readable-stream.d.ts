// readable-stream@2 ships without types; it mirrors Node's `stream` API.
declare module 'readable-stream' {
  // eslint-disable-next-line import/no-nodejs-modules
  export {
    Duplex,
    PassThrough,
    Readable,
    Stream,
    Transform,
    Writable,
  } from 'stream';
}
