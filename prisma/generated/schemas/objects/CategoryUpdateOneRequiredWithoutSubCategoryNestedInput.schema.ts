import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryCreateWithoutSubCategoryInputObjectSchema } from './CategoryCreateWithoutSubCategoryInput.schema';
import { CategoryUncheckedCreateWithoutSubCategoryInputObjectSchema } from './CategoryUncheckedCreateWithoutSubCategoryInput.schema';
import { CategoryCreateOrConnectWithoutSubCategoryInputObjectSchema } from './CategoryCreateOrConnectWithoutSubCategoryInput.schema';
import { CategoryUpsertWithoutSubCategoryInputObjectSchema } from './CategoryUpsertWithoutSubCategoryInput.schema';
import { CategoryWhereUniqueInputObjectSchema } from './CategoryWhereUniqueInput.schema';
import { CategoryUpdateToOneWithWhereWithoutSubCategoryInputObjectSchema } from './CategoryUpdateToOneWithWhereWithoutSubCategoryInput.schema';
import { CategoryUpdateWithoutSubCategoryInputObjectSchema } from './CategoryUpdateWithoutSubCategoryInput.schema';
import { CategoryUncheckedUpdateWithoutSubCategoryInputObjectSchema } from './CategoryUncheckedUpdateWithoutSubCategoryInput.schema'

const makeSchema = () => z.object({
  create: z.union([z.lazy(() => CategoryCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => CategoryUncheckedCreateWithoutSubCategoryInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CategoryCreateOrConnectWithoutSubCategoryInputObjectSchema).optional(),
  upsert: z.lazy(() => CategoryUpsertWithoutSubCategoryInputObjectSchema).optional(),
  connect: z.lazy(() => CategoryWhereUniqueInputObjectSchema).optional(),
  update: z.union([z.lazy(() => CategoryUpdateToOneWithWhereWithoutSubCategoryInputObjectSchema), z.lazy(() => CategoryUpdateWithoutSubCategoryInputObjectSchema), z.lazy(() => CategoryUncheckedUpdateWithoutSubCategoryInputObjectSchema)]).optional()
}).strict();
export const CategoryUpdateOneRequiredWithoutSubCategoryNestedInputObjectSchema: z.ZodType<Prisma.CategoryUpdateOneRequiredWithoutSubCategoryNestedInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryUpdateOneRequiredWithoutSubCategoryNestedInput>;
export const CategoryUpdateOneRequiredWithoutSubCategoryNestedInputObjectZodSchema = makeSchema();
