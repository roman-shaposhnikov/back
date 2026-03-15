export interface DataSource<Item> {
  iterate(): Promise<Item[]>;
  add(name: string): Promise<Item>;
}
