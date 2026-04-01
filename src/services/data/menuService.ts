
let categories: any[] = [];
let products: any[] = [];

export function getCategories() {
  return categories;
}

export function getProducts() {
  return products;
}

export function addCategory(category: any) {
  categories.push(category);
}

export function addProduct(product: any) {
  products.push(product);
}
