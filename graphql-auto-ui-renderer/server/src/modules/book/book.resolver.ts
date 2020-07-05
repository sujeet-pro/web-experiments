import {
  Arg,
  Args,
  Authorized,
  FieldResolver,
  ID,
  Mutation,
  Query,
  Resolver,
  Root,
} from 'type-graphql'
import { getCustomRepository } from 'typeorm'
import { createBaseResolver } from '../../shared/resolvers/base.resolver'
import { PaginatedArgs } from '../../shared/args/paginated.args'
import { Author } from '../author/author.entity'
import { Genre } from '../genre/genre.entity'
import { Publication } from '../publication/publication.entity'
import { Book } from './book.entity'
import {
  BookOptionalInput,
  BookCreateInput,
  BookPaginatedResponse,
  BookUpdateInput,
} from './book.dto'
import { BookRepository } from './book.repository'
import { AuthorRepository } from '../author/author.repository'
import { GenreRepository } from '../genre/genre.repository'
import { PublicationRepository } from '../publication/publication.repository'

@Resolver((of) => Book)
export class BookResolver extends createBaseResolver(
  Book,
  BookCreateInput,
  BookUpdateInput,
) {
  private authorRepository = getCustomRepository(AuthorRepository)
  private genreRepository = getCustomRepository(GenreRepository)
  private publicationRepository = getCustomRepository(PublicationRepository)

  constructor() {
    super(getCustomRepository(BookRepository))
  }

  @Authorized()
  @Mutation((returns) => Book)
  async createBook(@Arg('data') data: BookCreateInput): Promise<Book> {
    const book = new Book()
    book.title = data.title
    book.status = data.status
    book.rating = data.rating
    await this.updateOptionalInputFields(book, data)
    await this.repository.save(book)
    return book
  }

  @Authorized()
  @Mutation((returns) => Book)
  async updateBookById(
    @Arg('id', (type) => ID) id: string,
    @Arg('data') data: BookUpdateInput,
  ): Promise<Book> {
    const toUpdate: Partial<Book> = {}
    if (data.title) {
      toUpdate.title = data.title
    }
    if (data.rating) {
      toUpdate.rating = data.rating
    }
    if (data.status) {
      toUpdate.status = data.status
    }
    await this.updateOptionalInputFields(toUpdate, data)
    await this.repository.update(id, toUpdate)
    return this.repository.findOne(id)
  }

  @Authorized()
  @Query((returns) => BookPaginatedResponse)
  async searchBook(
    @Args() { pageNumber, pageSize }: PaginatedArgs,
  ): Promise<BookPaginatedResponse> {
    const [items, total] = await this.repository.findAndCount({
      skip: (pageNumber - 1) * pageSize,
      take: pageSize,
    })
    return {
      pageNumber,
      pageSize,
      items,
      hasMore: pageSize * pageNumber - total < 0,
      total,
    }
  }

  @FieldResolver()
  async authors(@Root() book: Book): Promise<Author[]> {
    const bookWithAuthors = await this.repository.findOne({
      where: { id: book.id },
      relations: ['authorsConnection'],
    })
    return bookWithAuthors.authorsConnection
  }
  @FieldResolver()
  async genres(@Root() book: Book): Promise<Genre[]> {
    const bookWithGenres = await this.repository.findOne({
      where: { id: book.id },
      relations: ['genresConnection'],
    })
    return bookWithGenres.genresConnection
  }
  @FieldResolver()
  async publication(@Root() book: Book): Promise<Publication> {
    const bookWithPublication = await this.repository.findOne({
      where: { id: book.id },
      relations: ['publicationConnection'],
    })
    return bookWithPublication.publicationConnection
  }

  private async updateAuthors(book: Partial<Book>, authorIds?: string[]) {
    if (Array.isArray(authorIds)) {
      book.authorsConnection = await this.authorRepository.findByIds(authorIds)
    }
  }

  private async updateGenres(book: Partial<Book>, genreIds?: string[]) {
    if (Array.isArray(genreIds)) {
      book.genresConnection = await this.genreRepository.findByIds(genreIds)
    }
  }

  private async updatePublication(book: Partial<Book>, publicationId?: string) {
    if (publicationId) {
      book.publicationConnection = await this.publicationRepository.findOne(
        publicationId,
      )
    }
  }

  private async updateOptionalInputFields(
    book: Partial<Book>,
    input: BookOptionalInput,
  ) {
    await Promise.all([
      this.updateAuthors(book, input.authorIds),
      this.updateGenres(book, input.genreIds),
      this.updatePublication(book, input.publicationId),
    ])
  }
}
