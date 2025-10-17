import { z } from 'zod';

export const SubCategoryScalarFieldEnumSchema = z.enum(['id', 'name', 'slug', 'categoryId', 'createdAt', 'updatedAt'])

export type SubCategoryScalarFieldEnum = z.infer<typeof SubCategoryScalarFieldEnumSchema>;