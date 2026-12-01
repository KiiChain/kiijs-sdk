import { toBech32 } from '@cosmjs/encoding';
import { describe, expect, it } from 'vitest';

import { Bech32ToHex, HexToBech32 } from '../src/ethers';

describe('Bech32ToHex', () => {
  const hexAddress = '0x6647af9d3D958f0cE9D16913949A3A90B8A40a6a';
  const kiiAddress = 'kii1ver6l8fajk8se6w3dyfefx36jzu2gzn2qmu3t9';

  it('converts a kii address to its checksummed hex address', () => {
    expect(Bech32ToHex(kiiAddress)).toEqual(hexAddress);
  });

  it('round-trips with HexToBech32', () => {
    const bech32 = HexToBech32(hexAddress);
    expect(bech32).toEqual(kiiAddress);
    expect(Bech32ToHex(bech32 as string)).toEqual(hexAddress);
  });

  it('returns null for an empty string', () => {
    expect(Bech32ToHex('')).toBeNull();
  });

  it('returns null instead of throwing for a malformed bech32 string', () => {
    expect(Bech32ToHex('not-an-address')).toBeNull();
  });

  it('returns null instead of throwing for a bad checksum', () => {
    const badChecksum = `${kiiAddress.slice(0, -1)}q`;
    expect(Bech32ToHex(badChecksum)).toBeNull();
  });

  it('returns null for a valid bech32 address with a different prefix', () => {
    const cosmosAddress = toBech32(
      'cosmos',
      Buffer.from(hexAddress.slice(2), 'hex')
    );
    expect(Bech32ToHex(cosmosAddress)).toBeNull();
  });

  it('returns null instead of throwing for a payload that is not 20 bytes', () => {
    const longPayload = toBech32('kii', new Uint8Array(32).fill(1));
    const shortPayload = toBech32('kii', new Uint8Array([1]));
    expect(Bech32ToHex(longPayload)).toBeNull();
    expect(Bech32ToHex(shortPayload)).toBeNull();
  });
});

describe('HexToBech32', () => {
  const hexAddress = '0x6647af9d3D958f0cE9D16913949A3A90B8A40a6a';
  const kiiAddress = 'kii1ver6l8fajk8se6w3dyfefx36jzu2gzn2qmu3t9';

  it('converts a hex address to its kii bech32 address', () => {
    expect(HexToBech32(hexAddress)).toEqual(kiiAddress);
  });

  it('accepts a lowercase hex address', () => {
    expect(HexToBech32(hexAddress.toLowerCase())).toEqual(kiiAddress);
  });

  it('returns null for an empty string', () => {
    expect(HexToBech32('')).toBeNull();
  });

  it('returns null for a hex address without the 0x prefix', () => {
    expect(HexToBech32(hexAddress.slice(2))).toBeNull();
  });

  it('returns null for an invalid hex address', () => {
    expect(HexToBech32('0x123')).toBeNull();
    expect(
      HexToBech32('0xZZ47af9d3D958f0cE9D16913949A3A90B8A40a6a')
    ).toBeNull();
  });
});
