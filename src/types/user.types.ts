export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  age: number | null;
}

export type CreateUserData = Omit<User, 'id'> & { id: string };
export type UpdateUserData = Partial<Pick<User, 'username' | 'email' | 'name' | 'age'>>;