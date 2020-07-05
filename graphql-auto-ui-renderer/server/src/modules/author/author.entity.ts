import { Extensions, Field, ObjectType, Root } from 'type-graphql'
import { Column, Entity, ManyToMany } from 'typeorm'
import { BaseDataMapperEntity } from '../../shared/entity/base.entity'
import { EmailScalar } from '../../shared/scalers/email.scaler'
import { TextScalar } from '../../shared/scalers/text.scaler'
import { Book } from '../book/book.entity'

@ObjectType()
@Entity()
export class Author extends BaseDataMapperEntity {
  @Field({
    description: 'First name of the Author.',
  })
  @Column({ name: 'first_name' })
  firstName: string

  @Field({
    description: 'Last name of the Author.',
  })
  @Column({ name: 'last_name' })
  lastName: string

  @Field((type) => EmailScalar, {
    description:
      'Email Id of the Author. One email-id can only be assigned to a single author',
  })
  @Column({ unique: true })
  @Extensions({ isEmail: true })
  email: string

  @Field((type) => TextScalar, {
    description: `Description and additional details about the Author.`,
  })
  @Column('text')
  bio: string

  @ManyToMany((type) => Book, (book) => book.authorsConnection)
  booksConnection: Book[]

  @Field(() => [Book], {
    nullable: true,
    description: 'Books Authored by the author',
  })
  books: Book[]

  @Field({
    description:
      'Name field based on firstName and lastName using string concatenation with space',
    deprecationReason: 'Use field "firstName" & "lastName"',
  })
  name(@Root() parent: Author): string {
    return `${parent.firstName} ${parent.lastName}`
  }
}
