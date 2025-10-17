import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryCreateWithoutReportInputObjectSchema } from './CategoryCreateWithoutReportInput.schema';
import { CategoryUncheckedCreateWithoutReportInputObjectSchema } from './CategoryUncheckedCreateWithoutReportInput.schema';
import { CategoryCreateOrConnectWithoutReportInputObjectSchema } from './CategoryCreateOrConnectWithoutReportInput.schema';
import { CategoryWhereUniqueInputObjectSchema } from './CategoryWhereUniqueInput.schema'

const makeSchema = () => z.object({
  create: z.union([z.lazy(() => CategoryCreateWithoutReportInputObjectSchema), z.lazy(() => CategoryUncheckedCreateWithoutReportInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CategoryCreateOrConnectWithoutReportInputObjectSchema).optional(),
  connect: z.lazy(() => CategoryWhereUniqueInputObjectSchema).optional()
}).strict();
export const CategoryCreateNestedOneWithoutReportInputObjectSchema: z.ZodType<Prisma.CategoryCreateNestedOneWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryCreateNestedOneWithoutReportInput>;
export const CategoryCreateNestedOneWithoutReportInputObjectZodSchema = makeSchema();
