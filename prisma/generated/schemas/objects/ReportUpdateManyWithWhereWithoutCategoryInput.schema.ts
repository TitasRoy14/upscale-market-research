import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportScalarWhereInputObjectSchema } from './ReportScalarWhereInput.schema';
import { ReportUpdateManyMutationInputObjectSchema } from './ReportUpdateManyMutationInput.schema';
import { ReportUncheckedUpdateManyWithoutCategoryInputObjectSchema } from './ReportUncheckedUpdateManyWithoutCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => ReportScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => ReportUpdateManyMutationInputObjectSchema), z.lazy(() => ReportUncheckedUpdateManyWithoutCategoryInputObjectSchema)])
}).strict();
export const ReportUpdateManyWithWhereWithoutCategoryInputObjectSchema: z.ZodType<Prisma.ReportUpdateManyWithWhereWithoutCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportUpdateManyWithWhereWithoutCategoryInput>;
export const ReportUpdateManyWithWhereWithoutCategoryInputObjectZodSchema = makeSchema();
