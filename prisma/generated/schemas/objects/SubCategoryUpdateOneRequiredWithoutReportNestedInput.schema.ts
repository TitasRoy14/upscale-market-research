import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryCreateWithoutReportInputObjectSchema } from './SubCategoryCreateWithoutReportInput.schema';
import { SubCategoryUncheckedCreateWithoutReportInputObjectSchema } from './SubCategoryUncheckedCreateWithoutReportInput.schema';
import { SubCategoryCreateOrConnectWithoutReportInputObjectSchema } from './SubCategoryCreateOrConnectWithoutReportInput.schema';
import { SubCategoryUpsertWithoutReportInputObjectSchema } from './SubCategoryUpsertWithoutReportInput.schema';
import { SubCategoryWhereUniqueInputObjectSchema } from './SubCategoryWhereUniqueInput.schema';
import { SubCategoryUpdateToOneWithWhereWithoutReportInputObjectSchema } from './SubCategoryUpdateToOneWithWhereWithoutReportInput.schema';
import { SubCategoryUpdateWithoutReportInputObjectSchema } from './SubCategoryUpdateWithoutReportInput.schema';
import { SubCategoryUncheckedUpdateWithoutReportInputObjectSchema } from './SubCategoryUncheckedUpdateWithoutReportInput.schema'

const makeSchema = () => z.object({
  create: z.union([z.lazy(() => SubCategoryCreateWithoutReportInputObjectSchema), z.lazy(() => SubCategoryUncheckedCreateWithoutReportInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => SubCategoryCreateOrConnectWithoutReportInputObjectSchema).optional(),
  upsert: z.lazy(() => SubCategoryUpsertWithoutReportInputObjectSchema).optional(),
  connect: z.lazy(() => SubCategoryWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => SubCategoryUpdateToOneWithWhereWithoutReportInputObjectSchema), z.lazy(() => SubCategoryUpdateWithoutReportInputObjectSchema), z.lazy(() => SubCategoryUncheckedUpdateWithoutReportInputObjectSchema)]).optional()
}).strict();
export const SubCategoryUpdateOneRequiredWithoutReportNestedInputObjectSchema: z.ZodType<Prisma.SubCategoryUpdateOneRequiredWithoutReportNestedInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUpdateOneRequiredWithoutReportNestedInput>;
export const SubCategoryUpdateOneRequiredWithoutReportNestedInputObjectZodSchema = makeSchema();
