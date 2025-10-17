import { z } from 'zod';
import { SubCategorySelectObjectSchema } from './objects/SubCategorySelect.schema';
import { SubCategoryCreateManyInputObjectSchema } from './objects/SubCategoryCreateManyInput.schema';

export const SubCategoryCreateManyAndReturnSchema = z.object({ select: SubCategorySelectObjectSchema.optional(), data: z.union([ SubCategoryCreateManyInputObjectSchema, z.array(SubCategoryCreateManyInputObjectSchema) ]), skipDuplicates: z.boolean().optional() }).strict()