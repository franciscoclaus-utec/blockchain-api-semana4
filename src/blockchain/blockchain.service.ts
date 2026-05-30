import { Injectable } from '@nestjs/common';
import { BlockchainAdapter } from './blockchain.adapter';
import { parseEther } from 'ethers';

@Injectable()
export class BlockchainService {
  constructor(private adapter: BlockchainAdapter) {}

  async transfer(to: string) {
    try {
      const wallet = this.adapter.getWallet();

      const tx = await wallet.sendTransaction({
        to: to,
        value: parseEther('0.001'),
      });

      console.log('Entró en la mempool, TxHash: ', tx.hash);

      const receipt = await tx.wait();

      console.log('Tx minada:', receipt);

      return {
        txHash: tx.hash,
        status: receipt?.status === 1 ? 'success' : 'failed',
        receipt,
      };
    } catch (error) {
      console.log(error);

      throw new Error('Error al realizar la transferencia');
    }
  }
}
