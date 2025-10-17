import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryCreateWithoutReportInputObjectSchema } from './SubCategoryCreateWithoutReportInput.schema';
import { SubCategoryUncheckedCreateWithoutReportInputObjectSchema } from './SubCategoryUncheckedCreateWithoutReportInput.schema';
import { SubCategoryCreateOrConnectWithoutReportInputObjectSchema } from './SubCategoryCreateOrConnectWithoutReportInput.schema';
import { SubCategoryWhereUniqueInputObjectSchema } from './SubCategoryWhereUniqueInput.schema'

const makeSchema = () => z.object({
  create: z.union([z.lazy(() => SubCategoryCreateWithoutReportInputObjectSchema), z.lazy(() => SubCategoryUncheckedCreateWithoutReportInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => SubCategoryCreateOrConnectWithoutReportInputObjectSchema).optional(),
  connect: z.lazy(() => SubCategoryWhereUniqueInputObjectSchema).optional()
}).strict();
export const SubCategoryCreateNestedOneWithoutReportInputObjectSchema: z.ZodType<Prisma.SubCategoryCreateNestedOneWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryCreateNestedOneWithoutReportInput>;
export const SubCategoryCreateNestedOneWithoutReportInputObjectZodSchema = makeSchema();
