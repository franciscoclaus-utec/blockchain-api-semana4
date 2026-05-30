import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JsonRpcProvider, Wallet } from 'ethers';

@Injectable()
export class BlockchainAdapter {
  private provider: JsonRpcProvider;
  private wallet: Wallet;

  constructor(configService: ConfigService) {
    const sepoliaRpcUrl = configService.get<string>('SEPOLIA_RPC_URL');
    if (!sepoliaRpcUrl) {
      throw new Error(
        'SEPOLIA_RPC_URL no está definido en las variables de entorno',
      );
    }

    const privateKey = configService.get<string>('PRIVATE_KEY');
    if (!privateKey) {
      throw new Error(
        'PRIVATE_KEY no está definido en las variables de entorno',
      );
    }

    this.provider = new JsonRpcProvider(sepoliaRpcUrl);
    this.wallet = new Wallet(privateKey, this.provider);
  }

  getProvider(): JsonRpcProvider {
    return this.provider;
  }

  getWallet(): Wallet {
    return this.wallet;
  }
}
