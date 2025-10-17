import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryWhereInputObjectSchema } from './SubCategoryWhereInput.schema'

const makeSchema = () => z.object({
  is: z.lazy(() => SubCategoryWhereInputObjectSchema).optional(),
  isNot: z.lazy(() => SubCategoryWhereInputObjectSchema).optional()
}).strict();
export const SubCategoryScalarRelationFilterObjectSchema: z.ZodType<Prisma.SubCategoryScalarRelationFilter> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryScalarRelationFilter>;
export const SubCategoryScalarRelationFilterObjectZodSchema = makeSchema();
