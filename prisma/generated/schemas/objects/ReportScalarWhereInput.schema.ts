import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { IntFilterObjectSchema } from './IntFilter.schema';
import { StringFilterObjectSchema } from './StringFilter.schema';
import { DateTimeFilterObjectSchema } from './DateTimeFilter.schema'

const reportscalarwhereinputSchema = z.object({
  AND: z.union([z.lazy(() => ReportScalarWhereInputObjectSchema), z.lazy(() => ReportScalarWhereInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => ReportScalarWhereInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => ReportScalarWhereInputObjectSchema), z.lazy(() => ReportScalarWhereInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => IntFilterObjectSchema), z.number().int()]).optional(),
  reportId: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  title: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  slug: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  content: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  categorySlug: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  subCategorySlug: z.union([z.lazy(() => StringFilterObjectSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeFilterObjectSchema), z.coerce.date()]).optional()
}).strict();
export const ReportScalarWhereInputObjectSchema: z.ZodType<Prisma.ReportScalarWhereInput> = reportscalarwhereinputSchema as unknown as z.ZodType<Prisma.ReportScalarWhereInput>;
export const ReportScalarWhereInputObjectZodSchema = reportscalarwhereinputSchema;
