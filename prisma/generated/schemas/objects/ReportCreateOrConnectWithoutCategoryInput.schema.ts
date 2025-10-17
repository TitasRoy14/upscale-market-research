import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportWhereUniqueInputObjectSchema } from './ReportWhereUniqueInput.schema';
import { ReportCreateWithoutCategoryInputObjectSchema } from './ReportCreateWithoutCategoryInput.schema';
import { ReportUncheckedCreateWithoutCategoryInputObjectSchema } from './ReportUncheckedCreateWithoutCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => ReportWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => ReportCreateWithoutCategoryInputObjectSchema), z.lazy(() => ReportUncheckedCreateWithoutCategoryInputObjectSchema)])
}).strict();
export const ReportCreateOrConnectWithoutCategoryInputObjectSchema: z.ZodType<Prisma.ReportCreateOrConnectWithoutCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportCreateOrConnectWithoutCategoryInput>;
export const ReportCreateOrConnectWithoutCategoryInputObjectZodSchema = makeSchema();
