import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportCreateManySubCategoryInputObjectSchema } from './ReportCreateManySubCategoryInput.schema'

const makeSchema = () => z.object({
  data: z.union([z.lazy(() => ReportCreateManySubCategoryInputObjectSchema), z.lazy(() => ReportCreateManySubCategoryInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const ReportCreateManySubCategoryInputEnvelopeObjectSchema: z.ZodType<Prisma.ReportCreateManySubCategoryInputEnvelope> = makeSchema() as unknown as z.ZodType<Prisma.ReportCreateManySubCategoryInputEnvelope>;
export const ReportCreateManySubCategoryInputEnvelopeObjectZodSchema = makeSchema();
