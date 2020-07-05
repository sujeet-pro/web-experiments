import { Directive, Field, ObjectType, Root } from 'type-graphql'
import { Column, Entity } from 'typeorm'
import { BaseActiveRecordEntity } from '../../shared/entity/base.entity'

@ObjectType()
@Entity()
export class User extends BaseActiveRecordEntity {
  @Field()
  @Column({ name: 'first_name' })
  firstName: string

  @Field()
  @Column({ name: 'last_name' })
  lastName: string

  @Field()
  @Column({ unique: true })
  email: string

  @Field((type) => [String])
  @Column('simple-array')
  roles: string[]

  @Field()
  @Directive('@deprecated(reason: "User firstName & lastName")')
  name(@Root() parent: User): string {
    return `${parent.firstName} ${parent.lastName}`
  }

  @Column()
  password: string

  @Column({ default: false })
  confirmed: boolean
}
