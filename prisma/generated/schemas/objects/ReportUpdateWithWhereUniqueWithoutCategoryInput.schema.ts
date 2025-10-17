import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportWhereUniqueInputObjectSchema } from './ReportWhereUniqueInput.schema';
import { ReportUpdateWithoutCategoryInputObjectSchema } from './ReportUpdateWithoutCategoryInput.schema';
import { ReportUncheckedUpdateWithoutCategoryInputObjectSchema } from './ReportUncheckedUpdateWithoutCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => ReportWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => ReportUpdateWithoutCategoryInputObjectSchema), z.lazy(() => ReportUncheckedUpdateWithoutCategoryInputObjectSchema)])
}).strict();
export const ReportUpdateWithWhereUniqueWithoutCategoryInputObjectSchema: z.ZodType<Prisma.ReportUpdateWithWhereUniqueWithoutCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportUpdateWithWhereUniqueWithoutCategoryInput>;
export const ReportUpdateWithWhereUniqueWithoutCategoryInputObjectZodSchema = makeSchema();
