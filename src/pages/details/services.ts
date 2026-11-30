import type { AxiosResponse } from 'axios';
import type { Product } from '../home/types';
import api from '../../services/api';

export async function getApiDetailsProducts(
   id: string
): Promise<AxiosResponse<Product, any>
> {
  return await api.get(`/products/${id}`);
}