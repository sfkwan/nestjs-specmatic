import { ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateUserDto {
  /**
   * User's full name
   * @example John Doe
   */
  @ApiPropertyOptional({ description: "User's full name" })
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  /**
   * User's email address
   * @example john@example.com
   */
  @ApiPropertyOptional({
    description: "User's email address",
    example: 'john@example.com',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  /**
   * Optional phone number in the format 12345678
   * @example 91234567
   */
  @ApiPropertyOptional({
    description: 'Optional phone number',
    example: '91234567',
  })
  @IsOptional()
  @IsString()
  phone?: string;
}
