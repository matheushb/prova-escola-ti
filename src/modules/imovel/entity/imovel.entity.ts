import { ApiProperty } from '@nestjs/swagger';
import { randomUUID } from 'crypto';
import { EntityProps } from 'src/common/utils/types/entity-props.type';
import { Comodo } from 'src/modules/comodo/entity/comodo.entity';

export class Imovel {
  @ApiProperty()
  id: string;

  @ApiProperty()
  descricao: string;

  @ApiProperty({ type: Date })
  data_compra: Date;

  @ApiProperty()
  endereco: string;

  @ApiProperty({ type: Date })
  created_at: Date;

  @ApiProperty({ type: Date })
  updated_at: Date;

  constructor(props: EntityProps<Imovel>) {
    this.id = props?.id ?? randomUUID();
    this.descricao = props.descricao;
    this.data_compra = props.data_compra;
    this.endereco = props.endereco;
    this.created_at = props?.created_at ?? new Date();
    this.updated_at = props?.updated_at ?? new Date();
  }
}

export class ImovelWithRelations extends Imovel {
  @ApiProperty()
  public comodos: Comodo[];

  constructor(props: EntityProps<Imovel> & { comodos: Comodo[] }) {
    super(props);
    this.comodos = props.comodos;
  }
}
