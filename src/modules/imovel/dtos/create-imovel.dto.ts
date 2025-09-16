/* eslint-disable @typescript-eslint/no-unsafe-call */
import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsString } from 'class-validator';

export class CreateImovelDto {
  @ApiProperty()
  @IsString()
  descricao: string;

  @ApiProperty()
  @IsDateString({ strict: true })
  data_compra: Date;

  @ApiProperty()
  @IsString()
  endereco: string;
}
