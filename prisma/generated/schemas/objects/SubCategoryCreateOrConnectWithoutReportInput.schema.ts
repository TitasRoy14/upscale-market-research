import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryWhereUniqueInputObjectSchema } from './SubCategoryWhereUniqueInput.schema';
import { SubCategoryCreateWithoutReportInputObjectSchema } from './SubCategoryCreateWithoutReportInput.schema';
import { SubCategoryUncheckedCreateWithoutReportInputObjectSchema } from './SubCategoryUncheckedCreateWithoutReportInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => SubCategoryWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => SubCategoryCreateWithoutReportInputObjectSchema), z.lazy(() => SubCategoryUncheckedCreateWithoutReportInputObjectSchema)])
}).strict();
export const SubCategoryCreateOrConnectWithoutReportInputObjectSchema: z.ZodType<Prisma.SubCategoryCreateOrConnectWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryCreateOrConnectWithoutReportInput>;
export const SubCategoryCreateOrConnectWithoutReportInputObjectZodSchema = makeSchema();
