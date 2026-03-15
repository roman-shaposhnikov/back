export interface User {
  id(): Promise<number>;
  name(): Promise<string>;
}

export interface Users {
  iterate(): Promise<User[]>;
  add(name: string): Promise<User>;
}
