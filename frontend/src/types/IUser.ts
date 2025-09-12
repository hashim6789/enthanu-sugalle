export interface IUser {
  id: string;
  email: string;
  userName: string;
  role: Role;
}

export type Role = "admin" | "user";
