import { Request, Response } from 'express';
import { userService } from '../services/user.service';
import { createUserSchema, updateUserSchema } from '../dtos/user.dto';

export class UserController {
  getAll(req: Request, res: Response) {
    const users = userService.getAllUsers();
    return res.json(users);
  }

  getById(req: Request, res: Response) {
    try {
      const user = userService.getUserById(req.params.id);
      return res.json(user);
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  }

  create(req: Request, res: Response) {
    try {
      const parsed = createUserSchema.parse(req.body);
      // Normalize age to never be undefined (service expects number | null)
      const payload = { ...parsed, age: parsed.age ?? null };
      const user = userService.createUser(payload);
      return res.status(201).json(user);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: error.errors });
      }
      if (error.message.includes('already exists')) {
        return res.status(409).json({ error: error.message });
      }
      return res.status(400).json({ error: error.message });
    }
  }

  update(req: Request, res: Response) {
    try {
      const parsed = updateUserSchema.parse(req.body);
      const user = userService.updateUser(req.params.id, parsed);
      return res.json(user);
    } catch (error: any) {
      if (error.name === 'ZodError') {
        return res.status(400).json({ error: error.errors });
      }
      if (error.message === 'User not found') {
        return res.status(404).json({ error: error.message });
      }
      if (error.message.includes('already exists')) {
        return res.status(409).json({ error: error.message });
      }
      return res.status(400).json({ error: 'Bad request' });
    }
  }

  delete(req: Request, res: Response) {
    try {
      userService.deleteUser(req.params.id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  }
}

export const userController = new UserController();