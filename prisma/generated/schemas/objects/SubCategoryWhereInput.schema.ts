import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { CategoryScalarRelationFilterObjectSchema } from './CategoryScalarRelationFilter.schema';
import { CategoryWhereInputObjectSchema } from './CategoryWhereInput.schema';
import { ReportListRelationFilterObjectSchema } from './ReportListRelationFilter.schema'

const subcategorywhereinputSchema = z.object({
  AND: z.union([z.lazy(() => SubCategoryWhereInputObjectSchema), z.lazy(() => SubCategoryWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => SubCategoryWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => SubCategoryWhereInputObjectSchema), z.lazy(() => SubCategoryWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  name: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  slug: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  categoryId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()]).optional(),
  category: z.union([z.lazy(() => CategoryScalarRelationFilterObjectSchema), z.lazy(() => CategoryWhereInputObjectSchema)]).optional(),
  report: z.lazy(() => ReportListRelationFilterObjectSchema).optional()
}).strict();
export const SubCategoryWhereInputObjectSchema: z.ZodType<Prisma.SubCategoryWhereInput> = subcategorywhereinputSchema as unknown as z.ZodType<Prisma.SubCategoryWhereInput>;
export const SubCategoryWhereInputObjectZodSchema = subcategorywhereinputSchema;
