import { fromBech32, toBech32, toHex } from '@cosmjs/encoding';
import { getAddress, isAddress } from 'ethers';

/**
 * Function to turn a kii bech32 into an associated hex address
 * @category Cosmos Interoperability
 */
export function Bech32ToHex(bechAddress: string): string | null {
  if (!bechAddress || typeof bechAddress !== 'string') return null;

  let prefix: string;
  let data: Uint8Array;
  try {
    ({ prefix, data } = fromBech32(bechAddress));
  } catch {
    return null;
  }
  if (prefix !== 'kii') return null;
  if (data.length !== 20) return null;

  const hex = getAddress(toHex(data));
  return hex;
}
/**
 * Function to turn a hex address into a respective bech32 kii address
 * @category Cosmos Interoperability
 */
export function HexToBech32(wallet: string) {
  if (!wallet || !wallet.startsWith('0x') || !isAddress(wallet)) {
    return null;
  }

  const bytes = Buffer.from(wallet.slice(2), 'hex');
  if (bytes.length !== 20) {
    return null;
  }

  return toBech32('kii', bytes);
}
