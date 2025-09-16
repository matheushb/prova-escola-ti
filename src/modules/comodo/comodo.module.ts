import { forwardRef, Module } from '@nestjs/common';
import { PrismaService } from 'src/common/db/prisma/prisma.service';
import { ComodoController } from './comodo.controller';
import { ComodoService } from './comodo.service';
import { ComodoPrismaRepository } from './repository/ comodo-prisma.repository';
import { COMODO_REPOSITORY } from './repository/comodo.repository';
import {
  COMODO_MAPPER,
  ComodoPrismaMapper,
} from './mapper/comodo-prisma.mapper';
import { ImovelModule } from '../imovel/imovel.module';

@Module({
  imports: [forwardRef(() => ImovelModule)],
  providers: [
    ComodoService,
    {
      provide: COMODO_MAPPER,
      useFactory: () => {
        return new ComodoPrismaMapper();
      },
    },
    {
      provide: COMODO_REPOSITORY,
      useFactory: (
        prismaService: PrismaService,
        comodoMapper: ComodoPrismaMapper,
      ) => {
        return new ComodoPrismaRepository(prismaService, comodoMapper);
      },
      inject: [PrismaService, COMODO_MAPPER],
    },
  ],
  controllers: [ComodoController],
  exports: [COMODO_MAPPER, ComodoService],
})
export class ComodoModule {}
