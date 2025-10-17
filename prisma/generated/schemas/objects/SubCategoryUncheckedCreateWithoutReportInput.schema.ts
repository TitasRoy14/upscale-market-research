import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';


const makeSchema = () => z.object({
  id: z.string().optional(),
  name: z.string(),
  slug: z.string(),
  categoryId: z.string(),
  createdAt: z.coerce.date().optional(),
  updatedAt: z.coerce.date().optional()
}).strict();
export const SubCategoryUncheckedCreateWithoutReportInputObjectSchema: z.ZodType<Prisma.SubCategoryUncheckedCreateWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUncheckedCreateWithoutReportInput>;
export const SubCategoryUncheckedCreateWithoutReportInputObjectZodSchema = makeSchema();
