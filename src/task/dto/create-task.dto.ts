import { IsNotEmpty, IsString, MinLength } from 'class-validator';
import { StartWith } from '../decorators/starts-with.decorators';

export class CreateTaskDto {
  @IsString()
  @MinLength(3)
  @IsNotEmpty()
  @StartWith('Task: ')
  title: string;
}
