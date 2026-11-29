import api from '../../services/api';
import type { AxiosResponse } from 'axios';
import type{ Product } from './types';

export async function getApiAllProducts(): Promise<AxiosResponse<Product[], any>
> {
   return await api.get("/products");
};

export async function getApiAllProductsOrdered(
   typeOrder: 'ascending' | 'descending'
): Promise<AxiosResponse<Product[], any>
> {
  return await api.get(`/products?order=${typeOrder}`);
}