import { ClassType, Field, Int, ObjectType } from 'type-graphql'

export const createPaginatedResponse = <TItem>(
  TItemClass: ClassType<TItem>,
) => {
  @ObjectType({ isAbstract: true })
  abstract class PaginatedResponseClass {
    @Field((type) => Int, {
      description: 'Requested Page number',
    })
    pageNumber: number

    @Field((type) => Int, {
      description: 'Requested Page size',
    })
    pageSize: number

    @Field((type) => [TItemClass], {
      description: `List of ${TItemClass.name}, based on the request`,
    })
    items: TItem[]

    @Field((type) => Int, {
      description: 'Total number of items based on the search query',
    })
    total: number

    @Field({
      description: '"True" if you have more pages, satisfying the parameters.',
    })
    hasMore: boolean
  }
  return PaginatedResponseClass
}
