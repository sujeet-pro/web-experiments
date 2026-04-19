import { Field, ObjectType } from 'type-graphql'
import { Column, Entity, ManyToMany } from 'typeorm'
import { BaseDataMapperEntity } from '../../shared/entity/base.entity'
import { Book } from '../book/book.entity'

@ObjectType()
@Entity()
export class Genre extends BaseDataMapperEntity {
  @Field({
    description: 'Name of the Genre. This is unique.',
  })
  @Column({ unique: true })
  name: string

  @ManyToMany((type) => Book, (book) => book.genresConnection)
  booksConnection: Book[]

  @Field(() => [Book], {
    nullable: true,
    description: 'List of books tagged with the genre.',
  })
  books: Book[]
}
