import { v4 as uuidv4 } from 'uuid';

export abstract class BaseEntity {
  protected constructor(
    public readonly id: string = uuidv4(),
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  equals(entity?: BaseEntity): boolean {
    if (entity === null || entity === undefined) {
      return false;
    }

    if (this === entity) {
      return true;
    }

    return this.id === entity.id;
  }
}
