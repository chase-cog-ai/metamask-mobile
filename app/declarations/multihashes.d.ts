declare module 'multihashes' {
  export function fromHexString(hash: string): Buffer;
  export function toHexString(hash: Buffer | Uint8Array): string;
  export function toB58String(hash: Buffer | Uint8Array): string;
  export function fromB58String(hash: string): Buffer;
  export function encode(
    digest: Buffer | Uint8Array,
    code: string | number,
    length?: number,
  ): Buffer;
  export function decode(buf: Buffer | Uint8Array): {
    code: number;
    name: string;
    length: number;
    digest: Buffer;
  };

  const multihash: {
    fromHexString: typeof fromHexString;
    toHexString: typeof toHexString;
    toB58String: typeof toB58String;
    fromB58String: typeof fromB58String;
    encode: typeof encode;
    decode: typeof decode;
  };
  export default multihash;
}
