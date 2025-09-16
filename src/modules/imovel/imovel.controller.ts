import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreateImovelDto } from './dtos/create-imovel.dto';
import { ImovelService } from './imovel.service';
import { UpdateImovelDto } from './dtos/update-imovel.dto';
import { CreateComodoDto } from '../comodo/dtos/create-comodo.dto';

@ApiTags('imovel')
@Controller('v1/imovel')
export class ImovelController {
  constructor(private readonly imovelService: ImovelService) {}

  @Post()
  create(@Body() body: CreateImovelDto) {
    return this.imovelService.create(body);
  }

  @Post('add-comodo')
  createComodo(@Body() body: CreateComodoDto) {
    return this.imovelService.addComodo(body);
  }

  @Delete('delete-comodo/:id')
  async deleteComodo(@Param('id') id: string) {
    await this.imovelService.removeComodo(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateImovelDto) {
    return this.imovelService.update(id, body);
  }

  @Get()
  find() {
    return this.imovelService.find();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.imovelService.findOne(id);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.imovelService.delete(id);
  }
}
