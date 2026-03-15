export interface LoginData {
  username: string;
  password: string;
}
export interface RegisterData {
  username: string;
  email: string;
  password: string;
  name: string;
  image: File | null;
}
export interface user {
  id: number;
  name: string;
  image: string;
  postsCount: number;
  comments_count: number;
}
