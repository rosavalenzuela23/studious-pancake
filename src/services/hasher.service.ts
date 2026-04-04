import { singleton } from 'tsyringe';

@singleton()
export default class HasherService {
  async getHash(data: object) {
    const encoder = new TextEncoder();
    const encodedData = encoder.encode(JSON.stringify(data));
    const byteArray = await crypto.subtle.digest('SHA-1', encodedData);
    const hashArray = Array.from(new Uint8Array(byteArray));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
}
