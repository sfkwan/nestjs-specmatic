import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsersService],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should include age only when provided', () => {
    const withAge = service.create({
      name: 'John Doe',
      email: 'john@example.com',
      age: 30,
    });
    expect(withAge).toHaveProperty('age', 30);

    const withoutAge = service.create({
      name: 'John Doe',
      email: 'john@example.com',
    });
    expect(withoutAge).not.toHaveProperty('age');
  });
});
