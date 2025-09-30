import { Test } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { Serialize } from 'src/interceptors/serialize.interceptor'
describe('AuthService', () => {
let service: AuthService;
let fakeUsersService: Partial<UsersService>;

beforeEach(async () => {
  //create a fake copy of the users service

  const users: User[] = [];

  fakeUsersService = {
    find: (email: string) => {
      const filteredUsers = users.filter((user) => {
        return user.email === email;
      });
      return Promise.resolve(filteredUsers);
    },
    create: (email: string, password: string) => {
      const user = {
        id: Math.floor(Math.random() * 999999),
        email,
        password,
      } as unknown as User;
      users.push(user);
      return Promise.resolve(user);
    },
  };

  //create a temporary testting D.I container
  const module = Test.createTestingModule({
    providers: [
      AuthService,
      {
        provide: UsersService,
        useValue: fakeUsersService,
      },
    ],
  }).compile();

  //The testing D.I container creates a new instance of the authentiation service
  service = (await module).get(AuthService);
});

it('can create an instance of the auth service', async () => {
  expect(service).toBeDefined();
});

it('can creates a new user with salted and hashed password', async () => {
  const user = await service.signup(
    'anosikejennifer@gmail.com',
    'anosikejennifer',
  );

  expect(user.password).not.toEqual('anosikejennifer');
  const [salt, hash] = user.password.split('.');

  expect(salt).toBeDefined();
  expect(hash).toBeDefined();
});

it('throws an error if user signs up with email that is in use', async () => {
  
await service.signup('test@gmail.com','prosklint')
  await expect(service.signup('test@gmail.com', 'prosklint')).rejects.toThrow();
});

it('throws an error if sign in is called with an unused email', async () => {
  await expect(service.signin('a', 'prosklint')).rejects.toThrow();
});

it('throws an error if an invalid password is provided', async () => {
  await service.signup('test@gmail.com', 'prosklint')

  await expect(service.signin('test@gmail.com', 'test')).rejects.toThrow();
});

it('returns a user if the correct password is provided', async () => {
  
await service.signup('prosklint@gmail.com', 'my')
  const user = await service.signin('prosklint@gmail.com', 'my');

  expect(user).toBeDefined();
});
})
