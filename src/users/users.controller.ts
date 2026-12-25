import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { UsersService } from './users.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { UserResponseDto } from './dto/user-response.dto.js';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  /**
   * Create a new user
   */
  @Post()
  @ApiOkResponse({
    description: 'The user has been successfully created',
    type: UserResponseDto,
  })
  create(@Body() createUserDto: CreateUserDto): UserResponseDto {
    return this.usersService.create(createUserDto);
  }

  /**
   * Get all users
   */
  @Get()
  findAll(): UserResponseDto[] {
    return this.usersService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a user by ID', operationId: 'getUserById' })
  @ApiParam({
    name: 'id',
    description: 'The ID of the user',
    type: Number,
    example: 1,
  })
  @ApiOkResponse({
    description: 'The user has been successfully retrieved',
    type: UserResponseDto,
  })
  findOne(@Param('id', ParseIntPipe) id: number): UserResponseDto {
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateUserDto: UpdateUserDto,
  ): UserResponseDto {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @ApiParam({
    name: 'id',
    description: 'The ID of the user to delete',
    required: true,
    type: Number,
    example: 1,
  })
  remove(@Param('id', ParseIntPipe) id: number): UserResponseDto {
    return this.usersService.remove(id);
  }
}
