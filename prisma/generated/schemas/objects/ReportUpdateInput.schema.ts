import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { CategoryUpdateOneRequiredWithoutReportNestedInputObjectSchema } from './CategoryUpdateOneRequiredWithoutReportNestedInput.schema';
import { SubCategoryUpdateOneRequiredWithoutReportNestedInputObjectSchema } from './SubCategoryUpdateOneRequiredWithoutReportNestedInput.schema'

const makeSchema = () => z.object({
  reportId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  title: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  slug: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  content: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  category: z.lazy(() => CategoryUpdateOneRequiredWithoutReportNestedInputObjectSchema).optional(),
  subCategory: z.lazy(() => SubCategoryUpdateOneRequiredWithoutReportNestedInputObjectSchema).optional()
}).strict();
export const ReportUpdateInputObjectSchema: z.ZodType<Prisma.ReportUpdateInput> = makeSchema() as unknown as z.ZodType<Prisma.ReportUpdateInput>;
export const ReportUpdateInputObjectZodSchema = makeSchema();
