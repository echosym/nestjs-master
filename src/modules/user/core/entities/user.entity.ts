import { BaseEntity } from '../../../../core/entities/base.entity';

export interface UserProps {
  id?: string;
  email: string;
  firstName: string;
  lastName: string;
  password?: string;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export class User extends BaseEntity {
  public readonly email: string;
  public readonly firstName: string;
  public readonly lastName: string;
  public readonly password?: string;
  public readonly isActive: boolean;

  constructor(props: UserProps) {
    super(props.id, props.createdAt, props.updatedAt);
    this.email = props.email;
    this.firstName = props.firstName;
    this.lastName = props.lastName;
    this.password = props.password;
    this.isActive = props.isActive ?? true;
  }

  get fullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }

  isPasswordSet(): boolean {
    return !!this.password;
  }

  // Static factory method for creating from Prisma data
  static fromPrisma(data: any): User {
    return new User({
      id: data.id,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      password: data.password,
      isActive: data.isActive,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
    });
  }
}
