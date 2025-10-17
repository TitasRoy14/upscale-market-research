import { z } from 'zod';
import { SubCategorySelectObjectSchema } from './objects/SubCategorySelect.schema';
import { SubCategoryIncludeObjectSchema } from './objects/SubCategoryInclude.schema';
import { SubCategoryUpdateInputObjectSchema } from './objects/SubCategoryUpdateInput.schema';
import { SubCategoryUncheckedUpdateInputObjectSchema } from './objects/SubCategoryUncheckedUpdateInput.schema';
import { SubCategoryWhereUniqueInputObjectSchema } from './objects/SubCategoryWhereUniqueInput.schema';

export const SubCategoryUpdateOneSchema = z.object({ select: SubCategorySelectObjectSchema.optional(), include: SubCategoryIncludeObjectSchema.optional(), data: z.union([SubCategoryUpdateInputObjectSchema, SubCategoryUncheckedUpdateInputObjectSchema]), where: SubCategoryWhereUniqueInputObjectSchema  })