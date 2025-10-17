import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SortOrderSchema } from '../enums/SortOrder.schema';
import { CategoryOrderByWithRelationInputObjectSchema } from './CategoryOrderByWithRelationInput.schema';
import { SubCategoryOrderByWithRelationInputObjectSchema } from './SubCategoryOrderByWithRelationInput.schema'

const makeSchema = () => z.object({
  id: SortOrderSchema.optional(),
  reportId: SortOrderSchema.optional(),
  title: SortOrderSchema.optional(),
  slug: SortOrderSchema.optional(),
  content: SortOrderSchema.optional(),
  categorySlug: SortOrderSchema.optional(),
  subCategorySlug: SortOrderSchema.optional(),
  createdAt: SortOrderSchema.optional(),
  updatedAt: SortOrderSchema.optional(),
  category: z.lazy(() => CategoryOrderByWithRelationInputObjectSchema).optional(),
  subCategory: z.lazy(() => SubCategoryOrderByWithRelationInputObjectSchema).optional()
}).strict();
export const ReportOrderByWithRelationInputObjectSchema: z.ZodType<Prisma.ReportOrderByWithRelationInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportOrderByWithRelationInput>;
export const ReportOrderByWithRelationInputObjectZodSchema = makeSchema();
