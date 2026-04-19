import { IsEmail, Length } from 'class-validator'
import { Field, InputType } from 'type-graphql'
import { PasswordScalar } from '../../shared/scalers/password.scaler'
import { User } from './user.entity'
import { UserExists } from './user-exists.constraint'

@InputType()
export class UserInput implements Partial<User> {
  @Field()
  @Length(2, 255)
  firstName: string

  @Field()
  @Length(2, 255)
  lastName: string

  @Field()
  @IsEmail()
  @UserExists()
  email: string

  @Field((type) => PasswordScalar)
  @Length(2, 20)
  password: string
}
