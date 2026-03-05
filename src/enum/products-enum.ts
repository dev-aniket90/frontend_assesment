export const ProductsFilterEnum = {
  ALL: "all",
  ACTIVE: "active",
  INACTIVE: "inactive",
} as const;
export type ProductsFilterEnum =
  (typeof ProductsFilterEnum)[keyof typeof ProductsFilterEnum];

export const ProductStatusEnum = {
  ACTIVE: "active",
  INACTIVE: "inactive",
} as const;
export type ProductStatusEnum =
  (typeof ProductStatusEnum)[keyof typeof ProductStatusEnum];
