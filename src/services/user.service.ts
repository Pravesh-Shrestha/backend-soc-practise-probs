import { User, CreateUserData, UpdateUserData } from '../types/user.types';
import { userRepository } from '../repositories/user.repository';

export class UserService {
  getAllUsers(): User[] {
    return userRepository.findAll();
  }

  getUserById(id: string): User {
    const user = userRepository.findById(id);
    if (!user) throw new Error('User not found');
    return user;
  }

  createUser(data: CreateUserData): User {
    // Check uniqueness
    if (userRepository.findById(data.id)) {
      throw new Error('User ID already exists');
    }
    if (userRepository.findByEmail(data.email)) {
      throw new Error('Email already exists');
    }
    if (userRepository.findByUsername(data.username)) {
      throw new Error('Username already exists');
    }

    return userRepository.create(data);
  }

  updateUser(id: string, data: UpdateUserData): User {
    const existingUser = userRepository.findById(id);
    if (!existingUser) throw new Error('User not found');

    // Check email/username conflicts (excluding current user)
    if (data.email && userRepository.findByEmail(data.email)?.id !== id) {
      throw new Error('Email already exists');
    }
    if (data.username && userRepository.findByUsername(data.username)?.id !== id) {
      throw new Error('Username already exists');
    }

    const updated = userRepository.update(id, data);
    if (!updated) throw new Error('Failed to update user');
    return updated;
  }

  deleteUser(id: string): void {
    const exists = userRepository.findById(id);
    if (!exists) throw new Error('User not found');

    const deleted = userRepository.delete(id);
    if (!deleted) throw new Error('Failed to delete user');
  }
}

export const userService = new UserService();