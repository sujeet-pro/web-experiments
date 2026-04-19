import {
  Args,
  Authorized,
  Extensions,
  FieldResolver,
  Query,
  Resolver,
  Root,
} from 'type-graphql'
import { getCustomRepository } from 'typeorm'
import { createBaseResolver } from '../../shared/resolvers/base.resolver'
import { PaginatedArgs } from '../../shared/args/paginated.args'
import { Book } from '../book/book.entity'
import { Author } from './author.entity'
import {
  AuthorCreateInput,
  AuthorPaginatedResponse,
  AuthorUpdateInput,
} from './author.dto'
import { AuthorRepository } from './author.repository'

@Resolver((of) => Author)
export class AuthorResolver extends createBaseResolver(
  Author,
  AuthorCreateInput,
  AuthorUpdateInput,
) {
  constructor() {
    super(getCustomRepository(AuthorRepository))
  }

  @Authorized()
  @Extensions({ type: 'search', for: 'Author' })
  @Query((returns) => AuthorPaginatedResponse)
  async searchAuthor(
    @Args() { pageNumber, pageSize }: PaginatedArgs,
  ): Promise<AuthorPaginatedResponse> {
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
  async books(@Root() author: Author): Promise<Book[]> {
    const authorWithBooks = await this.repository.findOne({
      where: { id: author.id },
      relations: ['booksConnection'],
    })
    return authorWithBooks.booksConnection
  }
}
