import { registerEnumType } from 'type-graphql'

export enum BookPublishState {
  PUBLISHED = 'PUBLISHED',
  UNPUBLISHED = 'UNPUBLISHED',
  DRAFT = 'DRAFT',
  DISCONTINUED = 'DISCONTINUED',
}

registerEnumType(BookPublishState, {
  name: 'BookPublishState',
  description: `Published State of a Book.`,
})
