import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportCreateWithoutSubCategoryInputObjectSchema } from './ReportCreateWithoutSubCategoryInput.schema';
import { ReportUncheckedCreateWithoutSubCategoryInputObjectSchema } from './ReportUncheckedCreateWithoutSubCategoryInput.schema';
import { ReportCreateOrConnectWithoutSubCategoryInputObjectSchema } from './ReportCreateOrConnectWithoutSubCategoryInput.schema';
import { ReportUpsertWithWhereUniqueWithoutSubCategoryInputObjectSchema } from './ReportUpsertWithWhereUniqueWithoutSubCategoryInput.schema';
import { ReportCreateManySubCategoryInputEnvelopeObjectSchema } from './ReportCreateManySubCategoryInputEnvelope.schema';
import { ReportWhereUniqueInputObjectSchema } from './ReportWhereUniqueInput.schema';
import { ReportUpdateWithWhereUniqueWithoutSubCategoryInputObjectSchema } from './ReportUpdateWithWhereUniqueWithoutSubCategoryInput.schema';
import { ReportUpdateManyWithWhereWithoutSubCategoryInputObjectSchema } from './ReportUpdateManyWithWhereWithoutSubCategoryInput.schema';
import { ReportScalarWhereInputObjectSchema } from './ReportScalarWhereInput.schema'

const makeSchema = () => z.object({
  create: z.union([z.lazy(() => ReportCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportCreateWithoutSubCategoryInputObjectSchema).array(), z.lazy(() => ReportUncheckedCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportUncheckedCreateWithoutSubCategoryInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => ReportCreateOrConnectWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportCreateOrConnectWithoutSubCategoryInputObjectSchema).array()]).optional(),
  upsert: z.union([z.lazy(() => ReportUpsertWithWhereUniqueWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportUpsertWithWhereUniqueWithoutSubCategoryInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => ReportCreateManySubCategoryInputEnvelopeObjectSchema).optional(),
  set: z.union([z.lazy(() => ReportWhereUniqueInputObjectSchema), z.lazy(() => ReportWhereUniqueInputObjectSchema).array()]).optional(),
  disconnect: z.union([z.lazy(() => ReportWhereUniqueInputObjectSchema), z.lazy(() => ReportWhereUniqueInputObjectSchema).array()]).optional(),
  delete: z.union([z.lazy(() => ReportWhereUniqueInputObjectSchema), z.lazy(() => ReportWhereUniqueInputObjectSchema).array()]).optional(),
  connect: z.union([z.lazy(() => ReportWhereUniqueInputObjectSchema), z.lazy(() => ReportWhereUniqueInputObjectSchema).array()]).optional(),
  update: z.union([z.lazy(() => ReportUpdateWithWhereUniqueWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportUpdateWithWhereUniqueWithoutSubCategoryInputObjectSchema).array()]).optional(),
  updateMany: z.union([z.lazy(() => ReportUpdateManyWithWhereWithoutSubCategoryInputObjectSchema), z.lazy(() => ReportUpdateManyWithWhereWithoutSubCategoryInputObjectSchema).array()]).optional(),
  deleteMany: z.union([z.lazy(() => ReportScalarWhereInputObjectSchema), z.lazy(() => ReportScalarWhereInputObjectSchema).array()]).optional()
}).strict();
export const ReportUncheckedUpdateManyWithoutSubCategoryNestedInputObjectSchema: z.ZodType<Prisma.ReportUncheckedUpdateManyWithoutSubCategoryNestedInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportUncheckedUpdateManyWithoutSubCategoryNestedInput>;
export const ReportUncheckedUpdateManyWithoutSubCategoryNestedInputObjectZodSchema = makeSchema();
