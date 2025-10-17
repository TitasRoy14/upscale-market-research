import type { Prisma } from '../../../lib/generated/prisma';
import { z } from 'zod';
import { SubCategoryOrderByWithRelationInputObjectSchema } from './objects/SubCategoryOrderByWithRelationInput.schema';
import { SubCategoryWhereInputObjectSchema } from './objects/SubCategoryWhereInput.schema';
import { SubCategoryWhereUniqueInputObjectSchema } from './objects/SubCategoryWhereUniqueInput.schema';
import { SubCategoryCountAggregateInputObjectSchema } from './objects/SubCategoryCountAggregateInput.schema';
import { SubCategoryMinAggregateInputObjectSchema } from './objects/SubCategoryMinAggregateInput.schema';
import { SubCategoryMaxAggregateInputObjectSchema } from './objects/SubCategoryMaxAggregateInput.schema';

export const SubCategoryAggregateSchema: z.ZodType<Prisma.SubCategoryAggregateArgs> = z.object({ orderBy: z.union([SubCategoryOrderByWithRelationInputObjectSchema, SubCategoryOrderByWithRelationInputObjectSchema.array()]).optional(), where: SubCategoryWhereInputObjectSchema.optional(), cursor: SubCategoryWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), SubCategoryCountAggregateInputObjectSchema ]).optional(), _min: SubCategoryMinAggregateInputObjectSchema.optional(), _max: SubCategoryMaxAggregateInputObjectSchema.optional() }).strict() as unknown as z.ZodType<Prisma.SubCategoryAggregateArgs>;

export const SubCategoryAggregateZodSchema = z.object({ orderBy: z.union([SubCategoryOrderByWithRelationInputObjectSchema, SubCategoryOrderByWithRelationInputObjectSchema.array()]).optional(), where: SubCategoryWhereInputObjectSchema.optional(), cursor: SubCategoryWhereUniqueInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), _count: z.union([ z.literal(true), SubCategoryCountAggregateInputObjectSchema ]).optional(), _min: SubCategoryMinAggregateInputObjectSchema.optional(), _max: SubCategoryMaxAggregateInputObjectSchema.optional() }).strict();