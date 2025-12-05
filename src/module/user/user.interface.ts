export interface IUserRequest {
  message: string;
}

export interface IUserResponse<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data?: T;
}
