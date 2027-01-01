import {
  IsEmail,
  IsString,
  IsOptional,
  MinLength,
  MaxLength,
  IsNumber,
} from 'class-validator';

export class CreateUserDto {
  /**
   * User's full name
   * @example John Doe
   */
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  name!: string;

  /**
   * User's email address
   * @example john@example.com
   */
  @IsEmail()
  email!: string;

  /**
   * Optional phone number in the format 12345678
   * @example 91234567
   */
  @IsOptional()
  @IsString()
  phone?: string;

  /**
   * User's age
   * @example 30
   */
  @IsOptional()
  @IsNumber()
  age?: number;
}
