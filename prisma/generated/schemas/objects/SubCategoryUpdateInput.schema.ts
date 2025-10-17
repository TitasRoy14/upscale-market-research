import { z } from 'zod';
import type { Prisma } from '../../../../lib/generated/prisma';
import { StringFieldUpdateOperationsInputObjectSchema } from './StringFieldUpdateOperationsInput.schema';
import { DateTimeFieldUpdateOperationsInputObjectSchema } from './DateTimeFieldUpdateOperationsInput.schema';
import { CategoryUpdateOneRequiredWithoutSubCategoryNestedInputObjectSchema } from './CategoryUpdateOneRequiredWithoutSubCategoryNestedInput.schema';
import { ReportUpdateManyWithoutSubCategoryNestedInputObjectSchema } from './ReportUpdateManyWithoutSubCategoryNestedInput.schema'

const makeSchema = () => z.object({
  id: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  name: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  slug: z.union([z.string(), z.lazy(() => StringFieldUpdateOperationsInputObjectSchema)]).optional(),
  createdAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  updatedAt: z.union([z.coerce.date(), z.lazy(() => DateTimeFieldUpdateOperationsInputObjectSchema)]).optional(),
  category: z.lazy(() => CategoryUpdateOneRequiredWithoutSubCategoryNestedInputObjectSchema).optional(),
  report: z.lazy(() => ReportUpdateManyWithoutSubCategoryNestedInputObjectSchema).optional()
}).strict();
export const SubCategoryUpdateInputObjectSchema: z.ZodType<Prisma.SubCategoryUpdateInput> = makeSchema() as unknown as z.ZodType<Prisma.SubCategoryUpdateInput>;
export const SubCategoryUpdateInputObjectZodSchema = makeSchema();
