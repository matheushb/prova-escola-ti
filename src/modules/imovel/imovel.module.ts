import { forwardRef, Module } from '@nestjs/common';
import { ImovelController } from './imovel.controller';
import { ImovelService } from './imovel.service';
import { IMOVEL_REPOSITORY } from './repository/imovel.repository';
import { PrismaService } from 'src/common/db/prisma/prisma.service';
import {
  IMOVEL_MAPPER,
  ImovelPrismaMapper,
} from './mapper/imovel-prisma.mapper';
import { ImovelPrismaRepository } from './repository/imovel-prisma.repository';
import { ComodoModule } from '../comodo/comodo.module';
import {
  COMODO_MAPPER,
  ComodoPrismaMapper,
} from '../comodo/mapper/comodo-prisma.mapper';

@Module({
  imports: [forwardRef(() => ComodoModule)],
  controllers: [ImovelController],
  providers: [
    ImovelService,
    {
      provide: IMOVEL_MAPPER,
      useFactory: (comodoMapper: ComodoPrismaMapper) => {
        return new ImovelPrismaMapper(comodoMapper);
      },
      inject: [COMODO_MAPPER],
    },
    {
      provide: IMOVEL_REPOSITORY,
      useFactory: (
        prismaService: PrismaService,
        imovelMapper: ImovelPrismaMapper,
      ) => {
        return new ImovelPrismaRepository(prismaService, imovelMapper);
      },
      inject: [PrismaService, IMOVEL_MAPPER],
    },
  ],
  exports: [ImovelService],
})
export class ImovelModule {}
