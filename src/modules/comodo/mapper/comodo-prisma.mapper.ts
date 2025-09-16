/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { ComodoMapper } from './comodo-mapper';
import { Comodo as PrismaComodo } from 'generated/prisma';
import { Comodo } from '../entity/comodo.entity';

export const COMODO_MAPPER = Symbol('COMODO_MAPPER');

@Injectable()
export class ComodoPrismaMapper implements ComodoMapper<PrismaComodo> {
  mapFromEntity(entity: Comodo): PrismaComodo {
    return {
      id: entity.id,
      nome: entity.nome,
      imovel_id: entity.imovel_id,
      created_at: entity.created_at,
      updated_at: entity.updated_at,
    };
  }

  mapToEntity(external: PrismaComodo): Comodo {
    return new Comodo({
      id: external.id,
      nome: external.nome,
      imovel_id: external.imovel_id,
      created_at: external.created_at,
      updated_at: external.updated_at,
    });
  }
}
