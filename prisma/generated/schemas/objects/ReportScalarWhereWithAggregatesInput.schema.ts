import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { IntWithAggregatesFilterObjectSchema } from './IntWithAggregatesFilter.schema';
import { StringWithAggregatesFilterObjectSchema } from './StringWithAggregatesFilter.schema';
import { DateTimeWithAggregatesFilterObjectSchema } from './DateTimeWithAggregatesFilter.schema'

const reportscalarwherewithaggregatesinputSchema = z.object({
  AND: z.union([z.lazy(() => ReportScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => ReportScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  OR: z.lazy(() => ReportScalarWhereWithAggregatesInputObjectSchema).array().optional(),
  NOT: z.union([z.lazy(() => ReportScalarWhereWithAggregatesInputObjectSchema), z.lazy(() => ReportScalarWhereWithAggregatesInputObjectSchema).array()]).optional(),
  id: z.union([z.lazy(() => IntWithAggregatesFilterObjectSchema), z.number().int()]).optional(),
  reportId: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  title: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  slug: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  content: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  categorySlug: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  subCategorySlug: z.union([z.lazy(() => StringWithAggregatesFilterObjectSchema), z.string()]).optional(),
  createdAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterObjectSchema), z.coerce.date()]).optional(),
  updatedAt: z.union([z.lazy(() => DateTimeWithAggregatesFilterObjectSchema), z.coerce.date()]).optional()
}).strict();
export const ReportScalarWhereWithAggregatesInputObjectSchema: z.ZodType<Prisma.ReportScalarWhereWithAggregatesInput> = reportscalarwherewithaggregatesinputSchema as unknown as z.ZodType<Prisma.ReportScalarWhereWithAggregatesInput>;
export const ReportScalarWhereWithAggregatesInputObjectZodSchema = reportscalarwherewithaggregatesinputSchema;
