import { IsInt, Min } from 'class-validator'
import { ArgsType, Field, Int } from 'type-graphql'

@ArgsType()
export class PaginatedArgs {
  @Field((type) => Int, {
    defaultValue: 1,
    description:
      'Page Number of the search result. It starts at 1, Any value below 1 will be treated as 1.',
  })
  @IsInt()
  @Min(1)
  pageNumber: number

  @Field((type) => Int, {
    defaultValue: 20,
    description: 'List of maximum items you need in the search result',
  })
  @IsInt()
  @Min(1)
  pageSize: number
}
