import { Controller, Post, Body } from '@nestjs/common';
import { BlockchainService } from './blockchain.service';

@Controller('api')
export class BlockchainController {
  constructor(private readonly service: BlockchainService) {}

  @Post('transfer')
  async transfer(@Body('to') to: string) {
    return this.service.transfer(to);
  }
}
