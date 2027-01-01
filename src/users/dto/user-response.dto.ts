export class UserResponseDto {
  /**
   * Unique user identifier
   * @example 1
   */
  id!: number;

  /**
   * Full name of the user
   * @example John Doe
   */
  name!: string;

  /**
   * Email address
   * @example john@example.com
   */
  email!: string;

  /**
   * Optional phone number
   * @example 91234567
   */
  phone?: string;
}
