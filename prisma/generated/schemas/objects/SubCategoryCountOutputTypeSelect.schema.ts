import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';


const makeSchema = () => z.object({
  report: z.boolean().optional()
}).strict();
export const SubCategoryCountOutputTypeSelectObjectSchema: z.ZodType<Prisma.SubCategoryCountOutputTypeSelect> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryCountOutputTypeSelect>;
export const SubCategoryCountOutputTypeSelectObjectZodSchema = makeSchema();
