
export interface RegisterResponseDto {
  data: {
    id: number;
    name: string;
    email: string;
    created_at: string;
  };
}


export interface LoginResponseDto {
  data: {
    access_token: string;
    token_type: string;
    expires_in: number;
    user: {
      id: number;
      name: string;
      email: string;
    };
  };
}
