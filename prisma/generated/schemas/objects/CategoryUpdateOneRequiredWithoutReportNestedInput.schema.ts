import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryCreateWithoutReportInputObjectSchema } from './CategoryCreateWithoutReportInput.schema';
import { CategoryUncheckedCreateWithoutReportInputObjectSchema } from './CategoryUncheckedCreateWithoutReportInput.schema';
import { CategoryCreateOrConnectWithoutReportInputObjectSchema } from './CategoryCreateOrConnectWithoutReportInput.schema';
import { CategoryUpsertWithoutReportInputObjectSchema } from './CategoryUpsertWithoutReportInput.schema';
import { CategoryWhereUniqueInputObjectSchema } from './CategoryWhereUniqueInput.schema';
import { CategoryUpdateToOneWithWhereWithoutReportInputObjectSchema } from './CategoryUpdateToOneWithWhereWithoutReportInput.schema';
import { CategoryUpdateWithoutReportInputObjectSchema } from './CategoryUpdateWithoutReportInput.schema';
import { CategoryUncheckedUpdateWithoutReportInputObjectSchema } from './CategoryUncheckedUpdateWithoutReportInput.schema'

const makeSchema = () => z.object({
  create: z.union([z.lazy(() => CategoryCreateWithoutReportInputObjectSchema), z.lazy(() => CategoryUncheckedCreateWithoutReportInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CategoryCreateOrConnectWithoutReportInputObjectSchema).optional(),
  upsert: z.lazy(() => CategoryUpsertWithoutReportInputObjectSchema).optional(),
  connect: z.lazy(() => CategoryWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => CategoryUpdateToOneWithWhereWithoutReportInputObjectSchema), z.lazy(() => CategoryUpdateWithoutReportInputObjectSchema), z.lazy(() => CategoryUncheckedUpdateWithoutReportInputObjectSchema)]).optional()
}).strict();
export const CategoryUpdateOneRequiredWithoutReportNestedInputObjectSchema: z.ZodType<Prisma.CategoryUpdateOneRequiredWithoutReportNestedInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryUpdateOneRequiredWithoutReportNestedInput>;
export const CategoryUpdateOneRequiredWithoutReportNestedInputObjectZodSchema = makeSchema();
