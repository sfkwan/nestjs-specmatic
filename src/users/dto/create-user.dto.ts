import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    description: 'The name of the user',
    example: 'John Doe',
    type: String,
  })
  name!: string;

  @ApiProperty({
    description: 'The email address of the user',
    example: 'john@example.com',
    type: String,
  })
  email!: string;

  @ApiPropertyOptional({
    description: 'The age of the user',
    example: 30,
    type: Number,
  })
  age?: number;
}
