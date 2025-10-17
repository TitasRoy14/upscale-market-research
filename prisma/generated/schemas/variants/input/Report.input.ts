import { z } from 'zod';

// prettier-ignore
export const ReportInputSchema = z.object({
    id: z.number().int(),
    reportId: z.string(),
    title: z.string(),
    slug: z.string(),
    content: z.string(),
    categorySlug: z.string(),
    subCategorySlug: z.string(),
    category: z.unknown(),
    subCategory: z.unknown(),
    createdAt: z.date(),
    updatedAt: z.date()
}).strict();

export type ReportInputType = z.infer<typeof ReportInputSchema>;
