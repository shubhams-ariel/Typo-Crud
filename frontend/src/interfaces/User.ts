
export interface User {
  _id: string;
  text: string;
  user: {
    username: string;
    email?: string;
  };
}
