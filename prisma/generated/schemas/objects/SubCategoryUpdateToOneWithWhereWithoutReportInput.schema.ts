import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryWhereInputObjectSchema } from './SubCategoryWhereInput.schema';
import { SubCategoryUpdateWithoutReportInputObjectSchema } from './SubCategoryUpdateWithoutReportInput.schema';
import { SubCategoryUncheckedUpdateWithoutReportInputObjectSchema } from './SubCategoryUncheckedUpdateWithoutReportInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => SubCategoryWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => SubCategoryUpdateWithoutReportInputObjectSchema), z.lazy(() => SubCategoryUncheckedUpdateWithoutReportInputObjectSchema)])
}).strict();
export const SubCategoryUpdateToOneWithWhereWithoutReportInputObjectSchema: z.ZodType<Prisma.SubCategoryUpdateToOneWithWhereWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUpdateToOneWithWhereWithoutReportInput>;
export const SubCategoryUpdateToOneWithWhereWithoutReportInputObjectZodSchema = makeSchema();
