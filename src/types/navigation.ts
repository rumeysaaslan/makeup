export interface NavItem {
  label: string;
  href: string;
  subcategories?: SubCategory[];
}

export interface SubCategory {
  label: string;
  href: string;
  productType?: string;
}
