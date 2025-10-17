import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryScalarWhereInputObjectSchema } from './SubCategoryScalarWhereInput.schema';
import { SubCategoryUpdateManyMutationInputObjectSchema } from './SubCategoryUpdateManyMutationInput.schema';
import { SubCategoryUncheckedUpdateManyWithoutCategoryInputObjectSchema } from './SubCategoryUncheckedUpdateManyWithoutCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => SubCategoryScalarWhereInputObjectSchema),
  data: z.union([z.lazy(() => SubCategoryUpdateManyMutationInputObjectSchema), z.lazy(() => SubCategoryUncheckedUpdateManyWithoutCategoryInputObjectSchema)])
}).strict();
export const SubCategoryUpdateManyWithWhereWithoutCategoryInputObjectSchema: z.ZodType<Prisma.SubCategoryUpdateManyWithWhereWithoutCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUpdateManyWithWhereWithoutCategoryInput>;
export const SubCategoryUpdateManyWithWhereWithoutCategoryInputObjectZodSchema = makeSchema();
