import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportWhereUniqueInputObjectSchema } from './ReportWhereUniqueInput.schema';
import { ReportUpdateWithoutSubCategoryInputObjectSchema } from './ReportUpdateWithoutSubCategoryInput.schema';
import { ReportUncheckedUpdateWithoutSubCategoryInputObjectSchema } from './ReportUncheckedUpdateWithoutSubCategoryInput.schema';
import { ReportCreateWithoutSubCategoryInputObjectSchema } from './ReportCreateWithoutSubCategoryInput.schema';
import { ReportUncheckedCreateWithoutSubCategoryInputObjectSchema } from './ReportUncheckedCreateWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => ReportWhereUniqueInputObjectSchema),
  update: z.union([z.lazy(() => ReportUpdateWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportUncheckedUpdateWithoutSubCategoryInputObjectSchema)]),
  create: z.union([z.lazy(() => ReportCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportUncheckedCreateWithoutSubCategoryInputObjectSchema)])
}).strict();
export const ReportUpsertWithWhereUniqueWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.ReportUpsertWithWhereUniqueWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportUpsertWithWhereUniqueWithoutSubCategoryInput>;
export const ReportUpsertWithWhereUniqueWithoutSubCategoryInputObjectZodSchema = makeSchema();
