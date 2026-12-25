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
import { UserIdDto } from './dto/user-id.dto.js';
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

  /**
   * Get a user by ID
   */
  @Get(':id')
  @ApiOkResponse({
    description: 'The user has been successfully retrieved',
    type: UserResponseDto,
  })
  findOne(@Param() params: UserIdDto): UserResponseDto {
    return this.usersService.findOne(params.id);
  }

  /**
   * Update a user by ID
   */
  @Patch(':id')
  update(
    @Param() params: UserIdDto,
    @Body() updateUserDto: UpdateUserDto,
  ): UserResponseDto {
    return this.usersService.update(params.id, updateUserDto);
  }

  /**
   * Delete a user by ID
   */
  @Delete(':id')
  remove(@Param() params: UserIdDto): UserResponseDto {
    return this.usersService.remove(params.id);
  }
}
