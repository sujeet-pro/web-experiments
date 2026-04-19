import { Length, Max, Min } from 'class-validator'
import { Field, ID, InputType, ObjectType } from 'type-graphql'
import { BookPublishState } from '../../shared/enums/book-publish-state.enum'
import { createPaginatedResponse } from '../../shared/types/paginated-response.type'
import { PublicationCreateInput } from '../publication/publication.dto'
import { Book } from './book.entity'

@InputType({ isAbstract: true })
export abstract class BookOptionalInput {
  @Field((type) => ID, {
    nullable: true,
    description: 'Publication ID to link',
  })
  publicationId?: string

  @Field((type) => [ID], {
    nullable: true,
    description:
      'List of Author Ids to link. Any previous links will be removed.',
  })
  authorIds?: string[]

  @Field((type) => [ID], {
    nullable: true,
    description: 'List of genre Ids to link.',
  })
  genreIds?: string[]
}

@InputType({
  description: 'Book object to create an new Book.',
})
export class BookCreateInput extends BookOptionalInput
  implements Partial<Book> {
  @Field({ description: 'Book title/name of length between 2 and 255' })
  @Length(2, 255)
  title: string

  @Field(() => BookPublishState, { description: `Book's Published State` })
  status?: BookPublishState

  @Field({
    description: `Book's Rating between 1 and 10`,
  })
  @Min(1)
  @Max(10)
  rating: number
}

@InputType({
  description: 'Book object to update an exiting object',
})
export class BookUpdateInput extends BookOptionalInput
  implements Partial<Book> {
  @Field({
    nullable: true,
    description: 'Book title/name of length between 2 and 255',
  })
  @Length(2, 255)
  title: string

  @Field(() => BookPublishState, {
    nullable: true,
    description: `Book's Published State`,
  })
  status?: BookPublishState

  @Field({ nullable: true, description: `Book's Rating between 1 and 10` })
  @Min(1)
  @Max(10)
  rating: number
}

@ObjectType({
  description: 'Paginated Response for the Books',
})
export class BookPaginatedResponse extends createPaginatedResponse(Book) {}
