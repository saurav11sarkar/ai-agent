// export interface IUserRequest {
//   message: string;
// }

// export interface IUserResponse<T> {
//   statusCode: number;
//   success: boolean;
//   message: string;
//   data?: T;
// }

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
  createdAt: Date;
}
