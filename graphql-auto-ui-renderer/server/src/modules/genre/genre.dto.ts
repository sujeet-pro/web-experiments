import { Length } from 'class-validator'
import { Field, InputType, ObjectType } from 'type-graphql'
import { createPaginatedResponse } from '../../shared/types/paginated-response.type'
import { Genre } from './genre.entity'

@InputType({
  description: 'Genre Creation Object to create a new Genre',
})
export class GenreCreateInput implements Partial<Genre> {
  @Field({
    description: `Genre Name with length between 2 and 255 characters.`,
  })
  @Length(2, 255)
  name: string
}

@InputType({
  description: 'Genre Update Object to update existing Genre',
})
export class GenreUpdateInput implements Partial<Genre> {
  @Field({
    description: `Genre Name with length between 2 and 255 characters.`,
  })
  @Length(2, 255)
  name: string
}

@ObjectType({
  description: 'Paginated Response of Genre',
})
export class GenrePaginatedResponse extends createPaginatedResponse(Genre) {}
