import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';


const makeSchema = () => z.object({
  id: z.literal(true).optional(),
  name: z.literal(true).optional(),
  slug: z.literal(true).optional(),
  categoryId: z.literal(true).optional(),
  createdAt: z.literal(true).optional(),
  updatedAt: z.literal(true).optional()
}).strict();
export const SubCategoryMaxAggregateInputObjectSchema: z.ZodType<Prisma.SubCategoryMaxAggregateInputType> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryMaxAggregateInputType>;
export const SubCategoryMaxAggregateInputObjectZodSchema = makeSchema();
