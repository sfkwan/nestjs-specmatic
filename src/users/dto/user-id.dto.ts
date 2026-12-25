import { IsInt, Min } from 'class-validator';

export class UserIdDto {
  /**
   * The ID of the user
   * @example 1
   */
  @IsInt()
  @Min(1)
  id!: number;
}
