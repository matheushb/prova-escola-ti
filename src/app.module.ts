import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { PrismaModule } from './common/db/prisma/prisma.module';
import { ComodoModule } from './modules/comodo/comodo.module';
import { ImovelModule } from './modules/imovel/imovel.module';

@Module({
  imports: [PrismaModule, ImovelModule, ComodoModule],
  providers: [],
  controllers: [AppController],
})
export class AppModule {}
