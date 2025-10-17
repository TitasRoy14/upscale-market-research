import { z } from 'zod';

// prettier-ignore
export const CategoryResultSchema = z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    subCategory: z.array(z.unknown()).array(),
    createdAt: z.date(),
    updatedAt: z.date(),
    report: z.array(z.unknown()).array()
}).strict();

export type CategoryResultType = z.infer<typeof CategoryResultSchema>;
