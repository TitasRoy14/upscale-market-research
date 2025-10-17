import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryWhereInputObjectSchema } from './CategoryWhereInput.schema';
import { CategoryUpdateWithoutSubCategoryInputObjectSchema } from './CategoryUpdateWithoutSubCategoryInput.schema';
import { CategoryUncheckedUpdateWithoutSubCategoryInputObjectSchema } from './CategoryUncheckedUpdateWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  where: z.lazy(() => CategoryWhereInputObjectSchema).optional(),
  data: z.union([z.lazy(() => CategoryUpdateWithoutSubCategoryInputObjectSchema), z.lazy(() => CategoryUncheckedUpdateWithoutSubCategoryInputObjectSchema)])
}).strict();
export const CategoryUpdateToOneWithWhereWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.CategoryUpdateToOneWithWhereWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryUpdateToOneWithWhereWithoutSubCategoryInput>;
export const CategoryUpdateToOneWithWhereWithoutSubCategoryInputObjectZodSchema = makeSchema();
