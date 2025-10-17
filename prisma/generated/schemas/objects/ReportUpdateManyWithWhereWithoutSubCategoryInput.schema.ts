import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportScalarWhereInputObjectSchema } from './ReportScalarWhereInput.schema';
import { ReportUpdateManyMutationInputObjectSchema } from './ReportUpdateManyMutationInput.schema';
import { ReportUncheckedUpdateManyWithoutSubCategoryInputObjectSchema } from './ReportUncheckedUpdateManyWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => ReportScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => ReportUpdateManyMutationInputObjectSchema), z.lazy(() => ReportUncheckedUpdateManyWithoutSubCategoryInputObjectSchema)])
}).strict();
export const ReportUpdateManyWithWhereWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.ReportUpdateManyWithWhereWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportUpdateManyWithWhereWithoutSubCategoryInput>;
export const ReportUpdateManyWithWhereWithoutSubCategoryInputObjectZodSchema = makeSchema();
