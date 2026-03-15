export interface PostData {
  id: number;
  title: string;
  body: string;
  author: {
    id: number;
    profile_image: any;
    username: string;
    name: string;
  };
  image: string;
  created_at: string;
  comments_count: number;
}

export interface Comment {
  id: number;
  body: string;
  author: {
    id: number;
    profile_image: string;
    username: string;
    name: string;
  };
  created_at: string;
}
