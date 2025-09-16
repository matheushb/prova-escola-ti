/* eslint-disable @typescript-eslint/no-empty-object-type */
import { Repository } from 'src/common/intefaces/repository';
import { Imovel } from '../entity/imovel.entity';

export const IMOVEL_REPOSITORY = Symbol('IMOVEL_REPOSITORY');

export interface ImovelRepository extends Repository<Imovel> {}
