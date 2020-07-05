import { Field, ID, ObjectType } from 'type-graphql'
import {
  BaseEntity as ActiveRecordEntity,
  CreateDateColumn,
  DeleteDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  VersionColumn,
} from 'typeorm'

@ObjectType()
export abstract class BaseActiveRecordEntity extends ActiveRecordEntity {
  @Field(() => ID, {
    description: 'Unique UUID for the entity',
  })
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Field({
    description: 'Date of creation for the entity',
  })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @Field({
    description: 'Date on which the entity was last updated.',
  })
  @UpdateDateColumn({ name: 'last_updated_at' })
  lastUpdatedAt: Date

  @Field({
    nullable: true,
    description: 'Date on which the entity was deleted',
  })
  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date

  @Field({
    description:
      'Version number of the entity. This increases on each updated operation.',
  })
  @VersionColumn()
  version: number
}

@ObjectType()
export abstract class BaseDataMapperEntity {
  @Field(() => ID, { description: 'Unique UUID for the entity' })
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Field({ description: 'Date of creation for the entity' })
  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date

  @Field({ description: 'Date on which the entity was last updated.' })
  @UpdateDateColumn({ name: 'last_updated_at' })
  lastUpdatedAt: Date

  @Field({
    nullable: true,
    description: 'Date on which the entity was deleted',
  })
  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date

  @Field({
    description:
      'Version number of the entity. This increases on each updated operation.',
  })
  @VersionColumn()
  version: number
}
