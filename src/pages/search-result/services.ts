import type { AxiosResponse } from 'axios';
import type { Product } from '../home/types';
import api from '../../services/api';

export async function getApiProductsbyName(
   nameProduct: string
): Promise<AxiosResponse<Product[], any>
> {
  return await api.get(`/products?name=${nameProduct}`);
}

const normalizeCategory = (value: string) =>
  value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/s$/, '');

// A API não filtra por categoria, então o filtro é feito aqui ignorando acento, caixa e plural.
export async function getApiProductsByCategory(category: string): Promise<Product[]> {
  const response: AxiosResponse<Product[]> = await api.get('/products');
  const target = normalizeCategory(category);
  return response.data.filter(
    (product) => normalizeCategory(product.category ?? '') === target
  );
}