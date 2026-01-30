import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTodoDto {
  //tells swagger what to show and it expects a POST request
  @ApiProperty({ example: 'build todo api' })
  //Adds validation
  @IsString()
  @IsNotEmpty()
  title: string;
}
