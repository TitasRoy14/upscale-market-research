import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { ReportCreateManyCategoryInputObjectSchema } from './ReportCreateManyCategoryInput.schema'

const makeSchema = () => z.object({
  data: z.union([z.lazy(() => ReportCreateManyCategoryInputObjectSchema), z.lazy(() => ReportCreateManyCategoryInputObjectSchema).array()]),
  skipDuplicates: z.boolean().optional()
}).strict();
export const ReportCreateManyCategoryInputEnvelopeObjectSchema: z.ZodType<Prisma.ReportCreateManyCategoryInputEnvelope> = makeSchema() as unknown as z.ZodType<Prisma.ReportCreateManyCategoryInputEnvelope>;
export const ReportCreateManyCategoryInputEnvelopeObjectZodSchema = makeSchema();
