import { Directive, Field, ObjectType } from 'type-graphql'
import { Column, Entity, JoinTable, ManyToMany, ManyToOne } from 'typeorm'
import { BookPublishState } from '../../shared/enums/book-publish-state.enum'
import { Author } from '../author/author.entity'
import { BaseDataMapperEntity } from '../../shared/entity/base.entity'
import { Genre } from '../genre/genre.entity'
import { Publication } from '../publication/publication.entity'

@ObjectType()
@Entity()
export class Book extends BaseDataMapperEntity {
  @Field({
    description: 'Title/Name of the book.',
  })
  @Column({ unique: true })
  title: string

  @Field(() => BookPublishState, {
    description: 'Publish status of the book',
  })
  @Column({
    type: 'enum',
    enum: BookPublishState,
    default: BookPublishState.PUBLISHED,
  })
  status?: BookPublishState

  @Field({
    description: 'Rating of the book',
  })
  @Column()
  @Directive('@deprecated(reason: "Use `newField`.")')
  rating: number

  @ManyToMany((type) => Author, (author) => author.booksConnection)
  @JoinTable({
    name: 'book_author_map',
  })
  authorsConnection: Author[]

  @ManyToMany((type) => Genre, (genre) => genre.booksConnection)
  @JoinTable({
    name: 'book_genre_map',
  })
  genresConnection: Genre[]

  @ManyToOne(
    (type) => Publication,
    (publication) => publication.booksConnection,
  )
  publicationConnection: Publication

  @Field(() => [Author], {
    nullable: true,
    description: 'List of authors of the book',
  })
  authors: Author[]

  @Field(() => [Genre], {
    nullable: true,
    description: 'List of Genres the books belong to.',
  })
  genres: Genre[]

  @Field(() => Publication, {
    nullable: true,
    description: 'Publication details of the book',
  })
  publication: Publication
}
