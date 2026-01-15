import { type SchemaTypeDefinition } from "sanity";
import { categoryType } from "./categoryType";
import { productType } from "./productType";
import { brandType } from "./brandTypes";
import { blogType } from "./blogType";
import { authorType } from "./authorType";
import { addressType } from "./addressType";
import { blockContentType } from "./blockContent";
import { orderType } from "./orderTypes";
import { blogCategoryType } from "./blogCategory";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    categoryType,
    blockContentType,
    productType,
    orderType,
    brandType,
    blogType,
    blogCategoryType,
    authorType,
    addressType,
  ],
};
