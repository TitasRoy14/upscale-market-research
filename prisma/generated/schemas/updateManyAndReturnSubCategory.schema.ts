import { z } from 'zod';
import { SubCategorySelectObjectSchema } from './objects/SubCategorySelect.schema';
import { SubCategoryUpdateManyMutationInputObjectSchema } from './objects/SubCategoryUpdateManyMutationInput.schema';
import { SubCategoryWhereInputObjectSchema } from './objects/SubCategoryWhereInput.schema';

export const SubCategoryUpdateManyAndReturnSchema = z.object({ select: SubCategorySelectObjectSchema.optional(), data: SubCategoryUpdateManyMutationInputObjectSchema, where: SubCategoryWhereInputObjectSchema.optional()  }).strict()