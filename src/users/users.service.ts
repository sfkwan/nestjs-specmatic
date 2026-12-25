import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { UserResponseDto } from './dto/user-response.dto.js';

@Injectable()
export class UsersService {
  create(createUserDto: CreateUserDto) {
    return {
      id: Date.now(),
      name: createUserDto.name,
      email: createUserDto.email,
      ...(createUserDto.phone !== undefined && { phone: createUserDto.phone }),
    };
  }

  findAll(): UserResponseDto[] {
    return [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
      },
      {
        id: 3,
        name: 'Alex Johnson',
        email: 'alex@example.com',
      },
    ];
  }

  findOne(id: number): UserResponseDto {
    return {
      id,
      name: 'John Doe',
      email: 'john@example.com',
    };
  }

  update(id: number, updateUserDto: UpdateUserDto): UserResponseDto {
    return {
      id,
      name: updateUserDto.name ?? 'John Doe',
      email: updateUserDto.email ?? 'john@example.com',
      ...(updateUserDto.phone !== undefined && { phone: updateUserDto.phone }),
    };
  }

  remove(id: number): UserResponseDto {
    return {
      id,
      name: 'John Doe',
      email: 'john@example.com',
    };
  }
}
