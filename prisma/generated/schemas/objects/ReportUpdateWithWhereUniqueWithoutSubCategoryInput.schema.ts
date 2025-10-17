import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportWhereUniqueInputObjectSchema } from './ReportWhereUniqueInput.schema';
import { ReportUpdateWithoutSubCategoryInputObjectSchema } from './ReportUpdateWithoutSubCategoryInput.schema';
import { ReportUncheckedUpdateWithoutSubCategoryInputObjectSchema } from './ReportUncheckedUpdateWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => ReportWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => ReportUpdateWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportUncheckedUpdateWithoutSubCategoryInputObjectSchema)])
}).strict();
export const ReportUpdateWithWhereUniqueWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.ReportUpdateWithWhereUniqueWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportUpdateWithWhereUniqueWithoutSubCategoryInput>;
export const ReportUpdateWithWhereUniqueWithoutSubCategoryInputObjectZodSchema = makeSchema();
