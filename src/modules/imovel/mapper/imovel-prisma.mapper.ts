import { Inject, Injectable } from '@nestjs/common';
import { ImovelMapper } from './imovel-mapper';
import {
  Imovel as PrismaImovel,
  Comodo as PrismaComodo,
} from 'generated/prisma';
import { Imovel, ImovelWithRelations } from '../entity/imovel.entity';
import {
  COMODO_MAPPER,
  ComodoPrismaMapper,
} from 'src/modules/comodo/mapper/comodo-prisma.mapper';

type PrismaImovelWithComodos = PrismaImovel & {
  comodos: PrismaComodo[];
};
export const IMOVEL_MAPPER = Symbol('IMOVEL_MAPPER');

@Injectable()
export class ImovelPrismaMapper implements ImovelMapper<PrismaImovel> {
  constructor(
    @Inject(COMODO_MAPPER)
    private readonly comodoMapper: ComodoPrismaMapper,
  ) {}

  mapToEntityWithRelations(
    external: PrismaImovelWithComodos,
  ): ImovelWithRelations {
    return new ImovelWithRelations({
      id: external.id,
      data_compra: external.data_compra,
      descricao: external.descricao,
      endereco: external.endereco,
      created_at: external.created_at,
      updated_at: external.updated_at,
      comodos: external.comodos.length
        ? external.comodos.map((c) => this.comodoMapper.mapToEntity(c))
        : [],
    });
  }

  mapFromEntity(entity: Imovel): PrismaImovel {
    return {
      id: entity.id,
      data_compra: entity.data_compra,
      descricao: entity.descricao,
      endereco: entity.endereco,
      created_at: entity.created_at,
      updated_at: entity.updated_at,
    };
  }

  mapToEntity(external: PrismaImovel): Imovel {
    return new Imovel({
      id: external.id,
      endereco: external.endereco,
      data_compra: external.data_compra,
      descricao: external.descricao,
      created_at: external.created_at,
      updated_at: external.updated_at,
    });
  }
}
