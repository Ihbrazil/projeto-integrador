import api from '../../services/api';
import type { AxiosResponse } from 'axios';

import type { Product } from './types';

export async function getApiRecentsProducts(): Promise<AxiosResponse<Product[], any>
> {
  return await api.get('/products/recents');
}

export async function getApiRecommendedsProducts(): Promise<AxiosResponse<Product[], any>
> {
  return api.get('/products/recommended');
}