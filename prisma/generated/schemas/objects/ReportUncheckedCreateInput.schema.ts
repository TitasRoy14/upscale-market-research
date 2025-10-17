import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';


const makeSchema = () => z.object({
  id: z.number().int().optional(),
  reportId: z.string().optional(),
  title: z.string(),
  slug: z.string(),
  content: z.string(),
  categorySlug: z.string(),
  subCategorySlug: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
}).strict();
export const ReportUncheckedCreateInputObjectSchema: z.ZodType<Prisma.ReportUncheckedCreateInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportUncheckedCreateInput>;
export const ReportUncheckedCreateInputObjectZodSchema = makeSchema();
