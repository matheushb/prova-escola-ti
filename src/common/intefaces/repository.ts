export interface Repository<T> {
  create(entity: T): Promise<T>;
  update(entity: T): Promise<T>;
  find(): Promise<T[]>;
  findOne(id: string): Promise<T | null>;
  delete(id: string): Promise<void>;
}
