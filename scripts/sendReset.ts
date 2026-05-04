import { Address, toNano } from '@ton/core';
import { FirstContract } from '../wrappers/FirstContract';
import { NetworkProvider } from '@ton/blueprint';

const contractAddress = Address.parse('kQAlFzrPNJ3RZ2Z8ET4S4sZ34gQl0_w8YUwynSpSQmbm1zAQ');

export async function run(provider: NetworkProvider) {
  const firstContract = provider.open(new FirstContract(contractAddress));
  await firstContract.sendReset(provider.sender(), { value: toNano('0.05') });
  await provider.waitForLastTransaction();
}