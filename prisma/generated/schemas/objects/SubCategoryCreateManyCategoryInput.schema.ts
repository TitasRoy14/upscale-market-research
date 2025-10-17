import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';


const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
}).strict();
export const SubCategoryCreateManyCategoryInputObjectSchema: z.ZodType<Prisma.SubCategoryCreateManyCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryCreateManyCategoryInput>;
export const SubCategoryCreateManyCategoryInputObjectZodSchema = makeSchema();
