import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryUpdateWithoutSubCategoryInputObjectSchema } from './CategoryUpdateWithoutSubCategoryInput.schema';
import { CategoryUncheckedUpdateWithoutSubCategoryInputObjectSchema } from './CategoryUncheckedUpdateWithoutSubCategoryInput.schema';
import { CategoryCreateWithoutSubCategoryInputObjectSchema } from './CategoryCreateWithoutSubCategoryInput.schema';
import { CategoryUncheckedCreateWithoutSubCategoryInputObjectSchema } from './CategoryUncheckedCreateWithoutSubCategoryInput.schema';
import { CategoryWhereInputObjectSchema } from './CategoryWhereInput.schema'

const makeSchema = () => z.object({
  update: z.union([z.lazy(() => CategoryUpdateWithoutSubCategoryInputObjectSchema), z.lazy(() => CategoryUncheckedUpdateWithoutSubCategoryInputObjectSchema)]),
  create: z.union([z.lazy(() => CategoryCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => CategoryUncheckedCreateWithoutSubCategoryInputObjectSchema)]),
  where: z.lazy(() => CategoryWhereInputObjectSchema).optional()
}).strict();
export const CategoryUpsertWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.CategoryUpsertWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryUpsertWithoutSubCategoryInput>;
export const CategoryUpsertWithoutSubCategoryInputObjectZodSchema = makeSchema();
