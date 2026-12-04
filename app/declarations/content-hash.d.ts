declare module 'content-hash' {
  const contentHash: {
    decode(contentHash: string): string;
    getCodec(contentHash: string): string;
    encode(codec: string, value: string): string;
    fromIpfs(ipfsHash: string): string;
    fromSkylink(skylink: string): string;
    fromSwarm(swarmHash: string): string;
    fromArweave(arweave: string): string;
  };
  export default contentHash;
}
