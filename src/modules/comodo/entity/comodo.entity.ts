import { ApiProperty } from '@nestjs/swagger';
import { randomUUID } from 'crypto';
import { EntityProps } from 'src/common/utils/types/entity-props.type';

export class Comodo {
  @ApiProperty()
  id: string;

  @ApiProperty()
  nome: string;

  @ApiProperty()
  imovel_id: string;

  @ApiProperty({ type: Date })
  created_at: Date;

  @ApiProperty({ type: Date })
  updated_at: Date;

  constructor(props: EntityProps<Comodo>) {
    this.id = props.id ?? randomUUID();
    this.nome = props.nome;
    this.imovel_id = props.imovel_id;
    this.created_at = props.created_at ?? new Date();
    this.updated_at = props.updated_at ?? new Date();
  }
}
