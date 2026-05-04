import { Address, toNano } from '@ton/core';
import { FirstContract } from '../wrappers/FirstContract';
import { NetworkProvider } from '@ton/blueprint';

// `Address.parse()` converts string to address object
const contractAddress = Address.parse('kQAlFzrPNJ3RZ2Z8ET4S4sZ34gQl0_w8YUwynSpSQmbm1zAQ');

export async function run(provider: NetworkProvider) {
  // `provider.open()` creates a connection to the deployed contract
  const firstContract = provider.open(new FirstContract(contractAddress));
  // `toNano('0.05')` converts 0.05 TON to nanotons
  // `increaseBy: 42` tells the contract to increase the counter by 42
  await firstContract.sendIncrease(provider.sender(), { value: toNano('0.05'), increaseBy: 42 });
  // `waitForLastTransaction()` waits for the transaction to be processed on-chain
  await provider.waitForLastTransaction();
}