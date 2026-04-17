export interface ApiResponse<T> {
  data: T
  success: boolean
}

export interface ApiError {
  code: number
  message: string
}

export interface ITokensResponse {
  tokens: Tokens;
}

export interface Tokens {
  access: Access;
  refresh: Access;
}

export interface Access {
  token: string;
  expires: string;
}