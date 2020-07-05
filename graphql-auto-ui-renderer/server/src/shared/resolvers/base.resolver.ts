import { GraphQLResolveInfo } from 'graphql'
import {
  Arg,
  Authorized,
  ClassType,
  Directive,
  ID,
  Info,
  Mutation,
  Query,
  Resolver,
} from 'type-graphql'
import { Repository } from 'typeorm'

export function createBaseResolver<E, IC, IU>(
  entityType: ClassType<E>,
  inputCreateType: ClassType<IC>,
  inputUpdateType: ClassType<IU>,
) {
  @Resolver({ isAbstract: true })
  abstract class BaseResolver {
    protected constructor(public repository: Repository<E>) {}

    @Authorized()
    @Query((returns) => [entityType], {
      name: `findAll${entityType.name}s`,
      description: `
      Get All values for ${entityType.name}.
      This is a simple get All Entity feature and does not provide any way
      to order or paginate.
      `,
      deprecationReason: `Use Search API. It's paginated and hence performant.`,
    })
    async findAll(): Promise<E[]> {
      return this.repository.find()
    }

    @Authorized()
    @Query((returns) => entityType, {
      name: `find${entityType.name}ById`,
      nullable: true,
      description: `
      Find ${entityType.name} based on the ID of ${entityType.name}.
      If ID is not available, please use the search API.
      `,
    })
    async findById(
      @Arg('id', (type) => ID) id: string,
      @Info() info: GraphQLResolveInfo,
    ): Promise<E> {
      console.log(info.fieldNodes)
      return this.repository.findOne(id)
    }

    @Authorized()
    @Mutation((returns) => entityType, {
      name: `create${entityType.name}`,
      description: `
      Use this to create a new ${entityType.name}.
      Please use the search API to make sure, you don't try to create a duplicate
      entry.
      `,
    })
    async create(@Arg('data', () => inputCreateType) data: IC): Promise<E> {
      const entity = this.repository.create(data as any)
      await this.repository.save(entity)
      return (entity as unknown) as E
    }

    @Authorized()
    @Mutation((returns) => entityType, {
      name: `update${entityType.name}ById`,
      nullable: true,
      description: `
      This is use to update any existing ${entityType.name}.
      `,
    })
    async updateById(
      @Arg('id', (type) => ID) id: string,
      @Arg('data', () => inputUpdateType) data: IU,
    ): Promise<E> {
      await this.repository.update(id, data)
      return this.repository.findOne(id)
    }

    @Authorized()
    @Mutation((returns) => Boolean, {
      name: `delete${entityType.name}ById`,
      description: `
      Use this to delete a ${entityType.name}. This does the soft deletion.
      This operation can not rolled back. Make sure, you know what are you doing.
      Once, deleted, you can not update it back to make it available.
      `,
    })
    async deleteById(@Arg('id', (type) => ID) id: string): Promise<Boolean> {
      const deleteResult = await this.repository.softDelete(id)
      return deleteResult.affected === 1
    }
  }

  return BaseResolver
}
