import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportWhereUniqueInputObjectSchema } from './ReportWhereUniqueInput.schema';
import { ReportCreateWithoutSubCategoryInputObjectSchema } from './ReportCreateWithoutSubCategoryInput.schema';
import { ReportUncheckedCreateWithoutSubCategoryInputObjectSchema } from './ReportUncheckedCreateWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => ReportWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => ReportCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportUncheckedCreateWithoutSubCategoryInputObjectSchema)])
}).strict();
export const ReportCreateOrConnectWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.ReportCreateOrConnectWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportCreateOrConnectWithoutSubCategoryInput>;
export const ReportCreateOrConnectWithoutSubCategoryInputObjectZodSchema = makeSchema();
