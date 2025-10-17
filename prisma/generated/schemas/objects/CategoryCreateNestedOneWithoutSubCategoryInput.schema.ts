import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { CategoryCreateWithoutSubCategoryInputObjectSchema } from './CategoryCreateWithoutSubCategoryInput.schema';
import { CategoryUncheckedCreateWithoutSubCategoryInputObjectSchema } from './CategoryUncheckedCreateWithoutSubCategoryInput.schema';
import { CategoryCreateOrConnectWithoutSubCategoryInputObjectSchema } from './CategoryCreateOrConnectWithoutSubCategoryInput.schema';
import { CategoryWhereUniqueInputObjectSchema } from './CategoryWhereUniqueInput.schema'

const makeSchema = () => z.object({
  create: z.union([z.lazy(() => CategoryCreateWithoutSubCategoryInputObjectSchema), z.lazy(() => CategoryUncheckedCreateWithoutSubCategoryInputObjectSchema)]).optional(),
  connectOrCreate: z.lazy(() => CategoryCreateOrConnectWithoutSubCategoryInputObjectSchema).optional(),
  connect: z.lazy(() => CategoryWhereUniqueInputObjectSchema).optional()
}).strict();
export const CategoryCreateNestedOneWithoutSubCategoryInputObjectSchema: z.ZodType<Prisma.CategoryCreateNestedOneWithoutSubCategoryInput> = makeSchema() as unknown as z.ZodType<Prisma.CategoryCreateNestedOneWithoutSubCategoryInput>;
export const CategoryCreateNestedOneWithoutSubCategoryInputObjectZodSchema = makeSchema();
