import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema';
import { CategoryScalarRelationFilterObjectSchema } from './CategoryScalarRelationFilter.schema';
import { CategoryWhereInputObjectSchema } from './CategoryWhereInput.schema';
import { SubCategoryScalarRelationFilterObjectSchema } from './SubCategoryScalarRelationFilter.schema';
import { SubCategoryWhereInputObjectSchema } from './SubCategoryWhereInput.schema'

const reportwhereinputSchema = z.object({
  AND: z.union([z.lazy(() => ReportWhereInputObjectSchema), z.lazy(() => ReportWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => ReportWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => ReportWhereInputObjectSchema), z.lazy(() => ReportWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  reportId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  title: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  slug: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  content: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  categorySlug: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  subCategorySlug: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()]).optional(),
  category: z.union([z.lazy(() => CategoryScalarRelationFilterObjectSchema), z.lazy(() => CategoryWhereInputObjectSchema)]).optional(),
  subCategory: z.union([z.lazy(() => SubCategoryScalarRelationFilterObjectSchema), z.lazy(() => SubCategoryWhereInputObjectSchema)]).optional()
}).strict();
export const ReportWhereInputObjectSchema: z.ZodType<Prisma.ReportWhereInput> = reportwhereinputSchema as unknown as z.ZodType<Prisma.ReportWhereInput>;
export const ReportWhereInputObjectZodSchema = reportwhereinputSchema;
