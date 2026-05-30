import { Module } from '@nestjs/common';
import { BlockchainAdapter } from './blockchain.adapter';
import { BlockchainController } from './blockchain.controller';
import { BlockchainService } from './blockchain.service';

@Module({
  controllers: [BlockchainController],
  providers: [BlockchainService, BlockchainAdapter],
})
export class BlockchainModule {}
