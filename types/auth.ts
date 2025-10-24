type User = { id: string; } | null;
type LoginCredentials = { userId: string; password: string };

type AuthContextType = {
  user: any;
  login: () => void;
  logout: () => void;
  isLoading: boolean;
  isLoggedIn?: boolean;
};

type RegisterObj = { userName: string; email: string; password: string };


export type { AuthContextType, User, LoginCredentials, RegisterObj };