import { Inject, Injectable } from '@nestjs/common';
import { ImovelRepository } from './imovel.repository';
import { PrismaService } from 'src/common/db/prisma/prisma.service';
import {
  IMOVEL_MAPPER,
  ImovelPrismaMapper,
} from '../mapper/imovel-prisma.mapper';
import { Imovel } from '../entity/imovel.entity';
import { Prisma } from 'generated/prisma';

const IMOVEL_SELECT_FIELDS: Prisma.ImovelSelect = {
  id: true,
  data_compra: true,
  descricao: true,
  endereco: true,
  created_at: true,
  updated_at: true,
  comodos: true,
} as const;

@Injectable()
export class ImovelPrismaRepository implements ImovelRepository {
  constructor(
    private readonly prismaService: PrismaService,
    @Inject(IMOVEL_MAPPER)
    private readonly imovelPrismaMapper: ImovelPrismaMapper,
  ) {}

  async create(entity: Imovel): Promise<Imovel> {
    const imovel = await this.prismaService.imovel.create({
      data: this.imovelPrismaMapper.mapFromEntity(entity),
    });

    return this.imovelPrismaMapper.mapToEntity(imovel);
  }

  async update(entity: Imovel): Promise<Imovel> {
    const { id, ...updateProps } = entity;

    const createdImovel = await this.prismaService.imovel.update({
      data: updateProps,
      select: IMOVEL_SELECT_FIELDS,
      where: { id },
    });

    return this.imovelPrismaMapper.mapToEntityWithRelations(createdImovel);
  }

  async find(): Promise<Imovel[]> {
    const imoveis = await this.prismaService.imovel.findMany({
      select: IMOVEL_SELECT_FIELDS,
    });

    return imoveis.map((imovel) =>
      this.imovelPrismaMapper.mapToEntityWithRelations(imovel),
    );
  }

  async findOne(id: string): Promise<Imovel | null> {
    const imovel = await this.prismaService.imovel.findFirst({
      where: { id },
      select: IMOVEL_SELECT_FIELDS,
    });

    if (!imovel) return null;

    return this.imovelPrismaMapper.mapToEntityWithRelations(imovel);
  }

  async delete(id: string): Promise<void> {
    await this.prismaService.imovel.delete({ where: { id } });
  }
}
