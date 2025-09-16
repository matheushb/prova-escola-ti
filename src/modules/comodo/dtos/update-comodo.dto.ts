import { PartialType } from '@nestjs/swagger';
import { CreateComodoDto } from './create-comodo.dto';

export class UpdateComodoDto extends PartialType(CreateComodoDto) {}
