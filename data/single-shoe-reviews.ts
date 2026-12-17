import { airJordan6ReviewContent } from '@/data/air-jordan-6-review'
import { nikePegasusPlusReviewContent } from '@/data/nike-pegasus-plus-review'
import type { SingleShoeReviewContent } from '@/data/single-shoe-review'

export const singleShoeReviewContentBySlug: Partial<Record<string, SingleShoeReviewContent>> = {
  'air-jordan-6': airJordan6ReviewContent,
  'nike-pegasus-plus': nikePegasusPlusReviewContent,
}
