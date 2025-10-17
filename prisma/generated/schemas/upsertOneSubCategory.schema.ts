import { z } from 'zod';
import { SubCategorySelectObjectSchema } from './objects/SubCategorySelect.schema';
import { SubCategoryIncludeObjectSchema } from './objects/SubCategoryInclude.schema';
import { SubCategoryWhereUniqueInputObjectSchema } from './objects/SubCategoryWhereUniqueInput.schema';
import { SubCategoryCreateInputObjectSchema } from './objects/SubCategoryCreateInput.schema';
import { SubCategoryUncheckedCreateInputObjectSchema } from './objects/SubCategoryUncheckedCreateInput.schema';
import { SubCategoryUpdateInputObjectSchema } from './objects/SubCategoryUpdateInput.schema';
import { SubCategoryUncheckedUpdateInputObjectSchema } from './objects/SubCategoryUncheckedUpdateInput.schema';

export const SubCategoryUpsertSchema = z.object({ select: SubCategorySelectObjectSchema.optional(), include: SubCategoryIncludeObjectSchema.optional(), where: SubCategoryWhereUniqueInputObjectSchema, create: z.union([ SubCategoryCreateInputObjectSchema, SubCategoryUncheckedCreateInputObjectSchema ]), update: z.union([ SubCategoryUpdateInputObjectSchema, SubCategoryUncheckedUpdateInputObjectSchema ])  })