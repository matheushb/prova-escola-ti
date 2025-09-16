import { Inject, Injectable } from '@nestjs/common';
import { ComodoRepository } from './comodo.repository';
import { PrismaService } from 'src/common/db/prisma/prisma.service';
import {
  COMODO_MAPPER,
  ComodoPrismaMapper,
} from '../mapper/comodo-prisma.mapper';
import { Comodo } from '../entity/comodo.entity';

@Injectable()
export class ComodoPrismaRepository implements ComodoRepository {
  constructor(
    private readonly prismaService: PrismaService,
    @Inject(COMODO_MAPPER)
    private readonly comodoPrismaMapper: ComodoPrismaMapper,
  ) {}

  async create(entity: Comodo): Promise<Comodo> {
    const comodo = await this.prismaService.comodo.create({
      data: this.comodoPrismaMapper.mapFromEntity(entity),
    });

    return this.comodoPrismaMapper.mapToEntity(comodo);
  }

  async update(entity: Comodo): Promise<Comodo> {
    const { id, ...updateProps } = entity;

    const createdComodo = await this.prismaService.comodo.update({
      data: updateProps,
      where: { id },
    });

    return this.comodoPrismaMapper.mapToEntity(createdComodo);
  }

  async find(): Promise<Comodo[]> {
    const comodos = await this.prismaService.comodo.findMany();

    return comodos.map((comodo) => this.comodoPrismaMapper.mapToEntity(comodo));
  }

  async findOne(id: string): Promise<Comodo | null> {
    const comodo = await this.prismaService.comodo.findFirst({ where: { id } });

    if (!comodo) return null;

    return this.comodoPrismaMapper.mapToEntity(comodo);
  }

  async delete(id: string): Promise<void> {
    await this.prismaService.comodo.delete({ where: { id } });
  }
}
