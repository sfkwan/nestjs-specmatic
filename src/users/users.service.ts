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
      ...(createUserDto.age !== undefined && { age: createUserDto.age }),
    };
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number): UserResponseDto {
    return {
      id,
      name: 'John Doe',
      email: 'john@example.com',
    };
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
