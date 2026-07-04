export interface RegisterPayload {
  email: string;
  password: string;
  companyName: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  id: string;
  email: string;
  companyName: string;
  firmId?: string;
  token: string;
}
