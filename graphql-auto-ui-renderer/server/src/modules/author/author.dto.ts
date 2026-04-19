import { IsEmail, Length } from 'class-validator'
import { Field, InputType, ObjectType } from 'type-graphql'
import { TextScalar } from '../../shared/scalers/text.scaler'
import { createPaginatedResponse } from '../../shared/types/paginated-response.type'
import { Author } from './author.entity'

@InputType({
  description: 'Author Object to create a new Author.',
})
export class AuthorCreateInput implements Partial<Author> {
  @Field({
    description: `First name of the Author. (Min length of 5)`,
  })
  @Length(5)
  firstName: string

  @Field({
    description: `First name of the Author. (Min length of 2)`,
  })
  @Length(2)
  lastName: string

  @Field({ description: 'Email Id of the author.' })
  @IsEmail()
  email: string

  @Field((type) => TextScalar, {
    description: 'Additional details about the author.',
  })
  bio: string
}

@InputType({
  description: 'Author Object to update an existing Author.',
})
export class AuthorUpdateInput implements Partial<Author> {
  @Field({
    nullable: true,
    description: `First name of the Author. (Min length of 5)`,
  })
  @Length(5)
  firstName?: string

  @Field({
    nullable: true,
    description: `First name of the Author. (Min length of 2)`,
  })
  @Length(2)
  lastName?: string

  @Field({ nullable: true, description: 'Email Id of the author.' })
  @IsEmail()
  email: string

  @Field((type) => TextScalar, {
    nullable: true,
    description: 'Additional details about the author.',
  })
  bio?: string
}

@ObjectType({
  description: 'Paginated Response for the Author.',
})
export class AuthorPaginatedResponse extends createPaginatedResponse(Author) {}
