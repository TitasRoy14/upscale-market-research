import { z } from 'zod';

// prettier-ignore
export const SubCategoryResultSchema = z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    category: z.unknown(),
    categoryId: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
    report: z.array(z.unknown()).array()
}).strict();

export type SubCategoryResultType = z.infer<typeof SubCategoryResultSchema>;
