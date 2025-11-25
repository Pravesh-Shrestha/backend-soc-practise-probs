import { User, CreateUserData, UpdateUserData } from '../types/user.types';
import users from '../data/users.data';

export class UserRepository {
  findAll(): User[] {
    return users;
  }

  findById(id: string): User | undefined {
    return users.find(u => u.id === id);
  }

  findByEmail(email: string): User | undefined {
    return users.find(u => u.email === email);
  }

  findByUsername(username: string): User | undefined {
    return users.find(u => u.username === username);
  }

  create(userData: CreateUserData): User {
    const user: User = { ...userData, age: userData.age ?? null };
    users.push(user);
    return user;
  }

  update(id: string, data: UpdateUserData): User | null {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return null;

    users[index] = { ...users[index], ...data };
    return users[index];
  }

  delete(id: string): boolean {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return false;
    users.splice(index, 1);
    return true;
  }
}

export const userRepository = new UserRepository();