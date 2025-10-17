import type { Prisma } from '../../../lib/generated/prisma';
import { z } from 'zod';
import { SubCategorySelectObjectSchema } from './objects/SubCategorySelect.schema';
import { SubCategoryIncludeObjectSchema } from './objects/SubCategoryInclude.schema';
import { SubCategoryWhereUniqueInputObjectSchema } from './objects/SubCategoryWhereUniqueInput.schema';

export const SubCategoryFindUniqueSchema: z.ZodType<Prisma.SubCategoryFindUniqueArgs> = z.object({ select: SubCategorySelectObjectSchema.optional(), include: SubCategoryIncludeObjectSchema.optional(), where: SubCategoryWhereUniqueInputObjectSchema }).strict() as unknown as z.ZodType<Prisma.SubCategoryFindUniqueArgs>;

export const SubCategoryFindUniqueZodSchema = z.object({ select: SubCategorySelectObjectSchema.optional(), include: SubCategoryIncludeObjectSchema.optional(), where: SubCategoryWhereUniqueInputObjectSchema }).strict();