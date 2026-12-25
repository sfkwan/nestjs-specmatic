import { Test, TestingModule } from '@nestjs/testing';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';
import { UserIdDto } from './dto/user-id.dto.js';

describe('UsersController', () => {
  let controller: UsersController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [UsersService],
    }).compile();

    controller = module.get<UsersController>(UsersController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should find a user by ID', () => {
    const params = new UserIdDto();
    params.id = 1;

    expect(controller.findOne(params)).toEqual({
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
    });
  });
});
