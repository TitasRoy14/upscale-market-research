import { z } from 'zod';
import { SubCategorySelectObjectSchema } from './objects/SubCategorySelect.schema';
import { SubCategoryIncludeObjectSchema } from './objects/SubCategoryInclude.schema';
import { SubCategoryCreateInputObjectSchema } from './objects/SubCategoryCreateInput.schema';
import { SubCategoryUncheckedCreateInputObjectSchema } from './objects/SubCategoryUncheckedCreateInput.schema';

export const SubCategoryCreateOneSchema = z.object({ select: SubCategorySelectObjectSchema.optional(), include: SubCategoryIncludeObjectSchema.optional(), data: z.union([SubCategoryCreateInputObjectSchema, SubCategoryUncheckedCreateInputObjectSchema])  })