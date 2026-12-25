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
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name?: string;

  /**
   * User's email address
   * @example john@example.com
   */
  @IsOptional()
  @IsEmail()
  email?: string;

  /**
   * Optional phone number in the format 12345678
   * @example 91234567
   */
  @IsOptional()
  @IsString()
  phone?: string;
}
