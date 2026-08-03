import { z } from "zod";

/*
 * The contract this page expects from GET /api/menu/webMenu.
 *
 * Only the fields the UI actually reads are declared — zod drops the rest
 * (sortOrder, isAvailable, categoryId, subcategoryId), so the schema doubles as
 * a statement of what the page depends on. Types are inferred from the schemas
 * rather than written alongside them, so the shape lives in exactly one place.
 *
 * Prisma returns absent values as null, never undefined, hence nullable().
 */

const menuItemSchema = z.object({
  id: z.number(),
  name: z.string(),
  description: z.string().nullable(),
  price: z.number(),
  imageUrl: z.string().nullable(),
});

/** A course within a menu. A null name means the items carry no heading. */
const subcategorySchema = z.object({
  id: z.number(),
  name: z.string().nullable(),
  items: z.array(menuItemSchema),
});

const categorySchema = z.object({
  id: z.number(),
  name: z.string(),
  imageUrl: z.string().nullable(),
  subcategories: z.array(subcategorySchema),
});

export const webMenuSchema = z.array(categorySchema);

export type MenuItem = z.infer<typeof menuItemSchema>;
export type Subcategory = z.infer<typeof subcategorySchema>;
export type Category = z.infer<typeof categorySchema>;
