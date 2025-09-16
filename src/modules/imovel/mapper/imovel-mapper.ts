/* eslint-disable @typescript-eslint/no-empty-object-type */
import { Mapper } from 'src/common/mapper/mapper';
import { Imovel } from '../entity/imovel.entity';

export interface ImovelMapper<E> extends Mapper<Imovel, E> {}
