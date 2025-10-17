import { z } from 'zod';

export const ReportScalarFieldEnumSchema = z.enum(['id', 'reportId', 'title', 'slug', 'content', 'categorySlug', 'subCategorySlug', 'createdAt', 'updatedAt'])

export type ReportScalarFieldEnum = z.infer<typeof ReportScalarFieldEnumSchema>;