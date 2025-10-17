import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryWhereUniqueInputObjectSchema } from './CategoryWhereUniqueInput.schema';
import { CategoryCreateWithoutSubCategoryInputObjectSchema } from './CategoryCreateWithoutSubCategoryInput.schema';
import { CategoryUncheckedCreateWithoutSubCategoryInputObjectSchema } from './CategoryUncheckedCreateWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => CategoryWhereUniqueInputObjectSchema),
  create: z.union([z.lazy(() => CategoryCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => CategoryUncheckedCreateWithoutSubCategoryInputObjectSchema)])
}).strict();
export const CategoryCreateOrConnectWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.CategoryCreateOrConnectWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryCreateOrConnectWithoutSubCategoryInput>;
export const CategoryCreateOrConnectWithoutSubCategoryInputObjectZodSchema = makeSchema();
