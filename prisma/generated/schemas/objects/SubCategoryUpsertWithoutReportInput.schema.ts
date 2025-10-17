import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryUpdateWithoutReportInputObjectSchema } from './SubCategoryUpdateWithoutReportInput.schema';
import { SubCategoryUncheckedUpdateWithoutReportInputObjectSchema } from './SubCategoryUncheckedUpdateWithoutReportInput.schema';
import { SubCategoryCreateWithoutReportInputObjectSchema } from './SubCategoryCreateWithoutReportInput.schema';
import { SubCategoryUncheckedCreateWithoutReportInputObjectSchema } from './SubCategoryUncheckedCreateWithoutReportInput.schema';
import { SubCategoryWhereInputObjectSchema } from './SubCategoryWhereInput.schema'

const makeSchema = () => z.object({
  update: z.union([z.lazy(() => SubCategoryUpdateWithoutReportInputObjectSchema), z.lazy(() => SubCategoryUncheckedUpdateWithoutReportInputObjectSchema)]),
  create: z.union([z.lazy(() => SubCategoryCreateWithoutReportInputObjectSchema), z.lazy(() => SubCategoryUncheckedCreateWithoutReportInputObjectSchema)]),
  where: z.lazy(() => SubCategoryWhereInputObjectSchema).optional()
}).strict();
export const SubCategoryUpsertWithoutReportInputObjectSchema: z.ZodType<Prisma.SubCategoryUpsertWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUpsertWithoutReportInput>;
export const SubCategoryUpsertWithoutReportInputObjectZodSchema = makeSchema();
