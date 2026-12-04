declare module 'eth-ens-namehash' {
  export function hash(inputName: string): string;
  export function normalize(name: string): string;

  const namehash: {
    hash: typeof hash;
    normalize: typeof normalize;
  };
  export default namehash;
}
