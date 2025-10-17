import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryWhereUniqueInputObjectSchema } from './CategoryWhereUniqueInput.schema';
import { CategoryCreateWithoutReportInputObjectSchema } from './CategoryCreateWithoutReportInput.schema';
import { CategoryUncheckedCreateWithoutReportInputObjectSchema } from './CategoryUncheckedCreateWithoutReportInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => CategoryWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => CategoryCreateWithoutReportInputObjectSchema), z.lazy(() => CategoryUncheckedCreateWithoutReportInputObjectSchema)])
}).strict();
export const CategoryCreateOrConnectWithoutReportInputObjectSchema: z.ZodType<Prisma.CategoryCreateOrConnectWithoutReportInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryCreateOrConnectWithoutReportInput>;
export const CategoryCreateOrConnectWithoutReportInputObjectZodSchema = makeSchema();
