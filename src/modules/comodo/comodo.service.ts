import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { CreateComodoDto } from './dtos/create-comodo.dto';
import { UpdateComodoDto } from './dtos/update-comodo.dto';
import { Comodo } from './entity/comodo.entity';
import type { ComodoRepository } from './repository/comodo.repository';
import { COMODO_REPOSITORY } from './repository/comodo.repository';

@Injectable()
export class ComodoService {
  constructor(
    @Inject(COMODO_REPOSITORY)
    private readonly comodoRepository: ComodoRepository,
  ) {}

  async create(body: CreateComodoDto) {
    const comodo = new Comodo({
      ...body,
      created_at: new Date(),
      updated_at: new Date(),
    });

    return await this.comodoRepository.create(comodo);
  }

  async update(id: string, body: UpdateComodoDto) {
    const existingComodo = await this.findOne(id);

    const updatedComodo = new Comodo({
      ...existingComodo,
      ...body,
      updated_at: new Date(),
    });

    return await this.comodoRepository.update(updatedComodo);
  }

  async find() {
    return this.comodoRepository.find();
  }

  async findOne(id: string) {
    const comodo = await this.comodoRepository.findOne(id);

    if (!comodo) throw new NotFoundException(`Comodo with id ${id} not found`);

    return comodo;
  }

  async delete(id: string) {
    await this.findOne(id);
    await this.comodoRepository.delete(id);
  }
}
