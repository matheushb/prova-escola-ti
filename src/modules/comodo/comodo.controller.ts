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
import { ComodoService } from './comodo.service';
import { CreateComodoDto } from './dtos/create-comodo.dto';
import { UpdateComodoDto } from './dtos/update-comodo.dto';

@ApiTags('comodo')
@Controller('v1/comodo')
export class ComodoController {
  constructor(private readonly comodoService: ComodoService) {}

  @Post()
  create(@Body() body: CreateComodoDto) {
    return this.comodoService.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: UpdateComodoDto) {
    return this.comodoService.update(id, body);
  }

  @Get()
  find() {
    return this.comodoService.find();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.comodoService.findOne(id);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.comodoService.delete(id);
  }
}
