import {
  Args,
  Authorized,
  FieldResolver,
  Query,
  Resolver,
  Root,
} from 'type-graphql'
import { getCustomRepository } from 'typeorm'
import { PaginatedArgs } from '../../shared/args/paginated.args'
import { createBaseResolver } from '../../shared/resolvers/base.resolver'
import { Book } from '../book/book.entity'
import { BookRepository } from '../book/book.repository'
import { Genre } from './genre.entity'
import {
  GenreCreateInput,
  GenrePaginatedResponse,
  GenreUpdateInput,
} from './genre.dto'
import { GenreRepository } from './genre.repository'

@Resolver(of => Genre)
export class GenreResolver extends createBaseResolver(
  Genre,
  GenreCreateInput,
  GenreUpdateInput,
) {
  private bookRepository = getCustomRepository(BookRepository)
  constructor() {
    super(getCustomRepository(GenreRepository))
  }

  @Authorized()
  @Query(returns => GenrePaginatedResponse)
  async searchGenre(
    @Args() { pageNumber, pageSize }: PaginatedArgs,
  ): Promise<GenrePaginatedResponse> {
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
  async books(@Root() genre: Genre): Promise<Book[]> {
    const genreWithBooks = await this.repository.findOne({
      where: { id: genre.id },
      relations: ['booksConnection'],
    })
    return genreWithBooks.booksConnection
  }
}
