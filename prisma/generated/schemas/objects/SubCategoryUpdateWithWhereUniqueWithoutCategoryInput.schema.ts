import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { SubCategoryWhereUniqueInputObjectSchema } from './SubCategoryWhereUniqueInput.schema';
import { SubCategoryUpdateWithoutCategoryInputObjectSchema } from './SubCategoryUpdateWithoutCategoryInput.schema';
import { SubCategoryUncheckedUpdateWithoutCategoryInputObjectSchema } from './SubCategoryUncheckedUpdateWithoutCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => SubCategoryWhereUniqueInputObjectSchema),
  data: z.union([z.lazy(() => SubCategoryUpdateWithoutCategoryInputObjectSchema), z.lazy(() => SubCategoryUncheckedUpdateWithoutCategoryInputObjectSchema)])
}).strict();
export const SubCategoryUpdateWithWhereUniqueWithoutCategoryInputObjectSchema: z.ZodType<Prisma.SubCategoryUpdateWithWhereUniqueWithoutCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUpdateWithWhereUniqueWithoutCategoryInput>;
export const SubCategoryUpdateWithWhereUniqueWithoutCategoryInputObjectZodSchema = makeSchema();
