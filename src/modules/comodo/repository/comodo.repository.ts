/* eslint-disable @typescript-eslint/no-empty-object-type */
import { Comodo } from 'generated/prisma';
import { Repository } from 'src/common/intefaces/repository';

export const COMODO_REPOSITORY = Symbol('COMODO_REPOSITORY');

export interface ComodoRepository extends Repository<Comodo> {}
