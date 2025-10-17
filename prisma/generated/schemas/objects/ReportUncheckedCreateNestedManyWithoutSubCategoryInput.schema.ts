import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportCreateWithoutSubCategoryInputObjectSchema } from './ReportCreateWithoutSubCategoryInput.schema';
import { ReportUncheckedCreateWithoutSubCategoryInputObjectSchema } from './ReportUncheckedCreateWithoutSubCategoryInput.schema';
import { ReportCreateOrConnectWithoutSubCategoryInputObjectSchema } from './ReportCreateOrConnectWithoutSubCategoryInput.schema';
import { ReportCreateManySubCategoryInputEnvelopeObjectSchema } from './ReportCreateManySubCategoryInputEnvelope.schema';
import { ReportWhereUniqueInputObjectSchema } from './ReportWhereUniqueInput.schema'

const makeSchema = () => z.object({
  create: z.union([z.lazy(() => ReportCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportCreateWithoutSubCategoryInputObjectSchema).array(), z.lazy(() => ReportUncheckedCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportUncheckedCreateWithoutSubCategoryInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => ReportCreateOrConnectWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportCreateOrConnectWithoutSubCategoryInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => ReportCreateManySubCategoryInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => ReportWhereUniqueInputObjectSchema), z.lazy(() => ReportWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const ReportUncheckedCreateNestedManyWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.ReportUncheckedCreateNestedManyWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportUncheckedCreateNestedManyWithoutSubCategoryInput>;
export const ReportUncheckedCreateNestedManyWithoutSubCategoryInputObjectZodSchema = makeSchema();
