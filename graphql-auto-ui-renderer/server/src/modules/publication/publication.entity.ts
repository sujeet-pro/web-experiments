import { IsEmail, IsFQDN } from 'class-validator'
import { Field, ObjectType } from 'type-graphql'
import { Column, Entity, OneToMany } from 'typeorm'
import { BaseDataMapperEntity } from '../../shared/entity/base.entity'
import { EmailScalar } from '../../shared/scalers/email.scaler'
import { URLScalar } from '../../shared/scalers/url.scaler'
import { Book } from '../book/book.entity'

@ObjectType()
@Entity()
export class Publication extends BaseDataMapperEntity {
  @Field({
    description: 'Name of the publication house. This  is uniqe.',
  })
  @Column({ unique: true })
  name: string

  @Field((type) => EmailScalar, {
    description: 'Contact email Id of the publication',
  })
  @Column({ unique: true })
  email: string

  @Field((type) => URLScalar, {
    description: 'Website for the publication house.',
  })
  @Column({ unique: true })
  website: string

  @OneToMany((type) => Book, (book) => book.publicationConnection)
  booksConnection: Book[]

  @Field(() => [Book], {
    nullable: true,
    description: 'List of books published by the publication house.',
  })
  books: Book[]
}
