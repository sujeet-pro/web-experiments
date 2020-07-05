import { IsEmail, IsFQDN, Length } from 'class-validator'
import { Field, InputType, ObjectType } from 'type-graphql'
import { createPaginatedResponse } from '../../shared/types/paginated-response.type'
import { Publication } from './publication.entity'

@InputType({
  description: 'Publication Object to create a new publication',
})
export class PublicationCreateInput implements Partial<Publication> {
  @Field({
    description: `Publication Name with length between 2 and 255 characters.`,
  })
  @Length(2, 255)
  name: string

  @Field({
    description: 'Email address of the publication.',
  })
  @IsEmail()
  email: string

  @Field({
    description: 'Website of the publication. (Fully qualified domain name)',
  })
  @IsFQDN()
  website: string
}

@InputType({
  description: 'Publication object to update an existing publication',
})
export class PublicationUpdateInput implements Partial<Publication> {
  @Field({
    nullable: true,
    description: `Publication Name with length between 2 and 255 characters.`,
  })
  @Length(2, 255)
  name: string

  @Field({ nullable: true, description: 'Email address of the publication.' })
  @IsEmail()
  email: string

  @Field({
    nullable: true,
    description: 'Website of the publication. (Fully qualified domain name)',
  })
  @IsFQDN()
  website: string
}

@ObjectType({
  description: 'Paginated Response for the publications.',
})
export class PublicationPaginatedResponse extends createPaginatedResponse(
  Publication,
) {}
