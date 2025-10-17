import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { ReportUncheckedUpdateManyWithoutSubCategoryNestedInputObjectSchema } from './ReportUncheckedUpdateManyWithoutSubCategoryNestedInput.schema'

const makeSchema = () => z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  slug: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  categoryId: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  report: z.lazy(() => ReportUncheckedUpdateManyWithoutSubCategoryNestedInputObjectSchema).optional()
}).strict();
export const SubCategoryUncheckedUpdateInputObjectSchema: z.ZodType<Prisma.SubCategoryUncheckedUpdateInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUncheckedUpdateInput>;
export const SubCategoryUncheckedUpdateInputObjectZodSchema = makeSchema();
