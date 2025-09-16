import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateImovelDto } from './dtos/create-imovel.dto';
import { UpdateImovelDto } from './dtos/update-imovel.dto';
import { Imovel } from './entity/imovel.entity';
import type { ImovelRepository } from './repository/imovel.repository';
import { IMOVEL_REPOSITORY } from './repository/imovel.repository';
import { CreateComodoDto } from '../comodo/dtos/create-comodo.dto';
import { Comodo } from '../comodo/entity/comodo.entity';
import { ComodoService } from '../comodo/comodo.service';

@Injectable()
export class ImovelService {
  constructor(
    @Inject(IMOVEL_REPOSITORY)
    private readonly imovelRepository: ImovelRepository,
    private readonly comodoService: ComodoService,
  ) {}

  async create(body: CreateImovelDto) {
    const imovel = new Imovel({
      ...body,
      created_at: new Date(),
      updated_at: new Date(),
    });

    return await this.imovelRepository.create(imovel);
  }

  async addComodo(body: CreateComodoDto): Promise<Comodo> {
    return this.comodoService.create(body);
  }

  async removeComodo(id: string): Promise<void> {
    return this.comodoService.delete(id);
  }

  async update(id: string, body: UpdateImovelDto) {
    const existingImovel = await this.findOne(id);

    const updatedImovel = new Imovel({
      ...existingImovel,
      ...body,
      updated_at: new Date(),
    });

    return await this.imovelRepository.update(updatedImovel);
  }

  async find() {
    return this.imovelRepository.find();
  }

  async findOne(id: string) {
    const imovel = await this.imovelRepository.findOne(id);

    if (!imovel) throw new NotFoundException(`Imovel with id ${id} not found`);

    return imovel;
  }

  async delete(id: string) {
    await this.findOne(id);
    await this.imovelRepository.delete(id);
  }
}
