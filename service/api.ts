const BASE_URL = 'https://dummyjson.com';

export const fetchProducts = async () => {
  const res = await fetch(`${BASE_URL}/products`);
  const data = await res.json();

  return data.products;
};

export const fetchCategories = async () => {
  const res = await fetch(`${BASE_URL}/products/categories`);
  const data = await res.json();

  return data;
};

export const fetchProductsByCategory = async (category: string) => {
  const res = await fetch(`${BASE_URL}/products/category/${category}`);
  const data = await res.json();

  return data.products;
};

export const fetchProductById = async (id: string) => {
  const res = await fetch(`${BASE_URL}/products/${id}`);
  return res.json();
};
