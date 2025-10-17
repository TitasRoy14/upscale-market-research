import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryCreateWithoutCategoryInputObjectSchema } from './SubCategoryCreateWithoutCategoryInput.schema';
import { SubCategoryUncheckedCreateWithoutCategoryInputObjectSchema } from './SubCategoryUncheckedCreateWithoutCategoryInput.schema';
import { SubCategoryCreateOrConnectWithoutCategoryInputObjectSchema } from './SubCategoryCreateOrConnectWithoutCategoryInput.schema';
import { SubCategoryCreateManyCategoryInputEnvelopeObjectSchema } from './SubCategoryCreateManyCategoryInputEnvelope.schema';
import { SubCategoryWhereUniqueInputObjectSchema } from './SubCategoryWhereUniqueInput.schema'

const makeSchema = () => z.object({
  create: z.union([z.lazy(() => SubCategoryCreateWithoutCategoryInputObjectSchema), z.lazy(() => SubCategoryCreateWithoutCategoryInputObjectSchema).array(), z.lazy(() => SubCategoryUncheckedCreateWithoutCategoryInputObjectSchema), z.lazy(() => SubCategoryUncheckedCreateWithoutCategoryInputObjectSchema).array()]).optional(),
  connectOrCreate: z.union([z.lazy(() => SubCategoryCreateOrConnectWithoutCategoryInputObjectSchema), z.lazy(() => SubCategoryCreateOrConnectWithoutCategoryInputObjectSchema).array()]).optional(),
  createMany: z.lazy(() => SubCategoryCreateManyCategoryInputEnvelopeObjectSchema).optional(),
  connect: z.union([z.lazy(() => SubCategoryWhereUniqueInputObjectSchema), z.lazy(() => SubCategoryWhereUniqueInputObjectSchema).array()]).optional()
}).strict();
export const SubCategoryUncheckedCreateNestedManyWithoutCategoryInputObjectSchema: z.ZodType<Prisma.SubCategoryUncheckedCreateNestedManyWithoutCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUncheckedCreateNestedManyWithoutCategoryInput>;
export const SubCategoryUncheckedCreateNestedManyWithoutCategoryInputObjectZodSchema = makeSchema();
