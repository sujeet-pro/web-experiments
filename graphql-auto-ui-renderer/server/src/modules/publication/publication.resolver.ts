import {
  Args,
  Authorized,
  Directive,
  FieldResolver,
  Query,
  Resolver,
  Root,
} from 'type-graphql'
import { getCustomRepository } from 'typeorm'
import { PaginatedArgs } from '../../shared/args/paginated.args'
import { createBaseResolver } from '../../shared/resolvers/base.resolver'
import { Book } from '../book/book.entity'
import { Publication } from './publication.entity'
import {
  PublicationCreateInput,
  PublicationPaginatedResponse,
  PublicationUpdateInput,
} from './publication.dto'
import { PublicationRepository } from './publication.repository'

@Resolver((of) => Publication)
export class PublicationResolver extends createBaseResolver(
  Publication,
  PublicationCreateInput,
  PublicationUpdateInput,
) {
  constructor() {
    super(getCustomRepository(PublicationRepository))
  }

  @Authorized()
  @Query((returns) => PublicationPaginatedResponse)
  async searchPublication(
    @Args() { pageNumber, pageSize }: PaginatedArgs,
  ): Promise<PublicationPaginatedResponse> {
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
  async books(@Root() publication: Publication): Promise<Book[]> {
    try {
      const publicationWithBook = await this.repository.findOne({
        where: { id: publication.id },
        relations: ['booksConnection'],
      })
      return publicationWithBook.booksConnection
    } catch (e) {
      console.error(e)
      return null
    }
  }
}
