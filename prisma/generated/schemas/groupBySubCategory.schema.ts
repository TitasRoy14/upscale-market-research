import type { Prisma } from '../../../lib/generated/prisma';
import { z } from 'zod';
import { SubCategoryWhereInputObjectSchema } from './objects/SubCategoryWhereInput.schema';
import { SubCategoryOrderByWithAggregationInputObjectSchema } from './objects/SubCategoryOrderByWithAggregationInput.schema';
import { SubCategoryScalarWhereWithAggregatesInputObjectSchema } from './objects/SubCategoryScalarWhereWithAggregatesInput.schema';
import { SubCategoryScalarFieldEnumSchema } from './enums/SubCategoryScalarFieldEnum.schema';
import { SubCategoryCountAggregateInputObjectSchema } from './objects/SubCategoryCountAggregateInput.schema';
import { SubCategoryMinAggregateInputObjectSchema } from './objects/SubCategoryMinAggregateInput.schema';
import { SubCategoryMaxAggregateInputObjectSchema } from './objects/SubCategoryMaxAggregateInput.schema';

export const SubCategoryGroupBySchema: z.ZodType<Prisma.SubCategoryGroupByArgs> = z.object({ where: SubCategoryWhereInputObjectSchema.optional(), orderBy: z.union([SubCategoryOrderByWithAggregationInputObjectSchema, SubCategoryOrderByWithAggregationInputObjectSchema.array()]).optional(), having: SubCategoryScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(SubCategoryScalarFieldEnumSchema), _count: z.union([ z.literal(true), SubCategoryCountAggregateInputObjectSchema ]).optional(), _min: SubCategoryMinAggregateInputObjectSchema.optional(), _max: SubCategoryMaxAggregateInputObjectSchema.optional() }).strict() as unknown as z.ZodType<Prisma.SubCategoryGroupByArgs>;

export const SubCategoryGroupByZodSchema = z.object({ where: SubCategoryWhereInputObjectSchema.optional(), orderBy: z.union([SubCategoryOrderByWithAggregationInputObjectSchema, SubCategoryOrderByWithAggregationInputObjectSchema.array()]).optional(), having: SubCategoryScalarWhereWithAggregatesInputObjectSchema.optional(), take: z.number().optional(), skip: z.number().optional(), by: z.array(SubCategoryScalarFieldEnumSchema), _count: z.union([ z.literal(true), SubCategoryCountAggregateInputObjectSchema ]).optional(), _min: SubCategoryMinAggregateInputObjectSchema.optional(), _max: SubCategoryMaxAggregateInputObjectSchema.optional() }).strict();