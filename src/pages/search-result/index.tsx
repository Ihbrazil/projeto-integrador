import CardProduct from '../../components/card-product';
import UserTemplate from '../../templates/user-template';
import { useParams } from 'react-router-dom';

import { getApiProductsbyName, getApiProductsByCategory } from './services';
import { useEffect, useState } from 'react';
import type { Product } from '../home/types';
import ListLoading from '../../components/list-loading';
import { notifications as toast } from '../../utils/notifications';


export default function SearchProducts() {
  const params = useParams();

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(false);

  const nameProduct = params?.product;
  const category = params?.category;

  async function getProductsByName() {
    setIsLoadingProducts(true);
    try {
      if (category) {
        setAllProducts(await getApiProductsByCategory(category));
      } else {
        const response = await getApiProductsbyName(nameProduct ?? '');
        setAllProducts(response.data);
      }
    } catch (error) {
      console.error('Erro ao buscar produtos por nome');
      toast.error('Erro ao buscar produtos por nome', { toastId: 'search-products-error' });
    }
    setIsLoadingProducts(false);
  }

  useEffect(() => {
    getProductsByName();
  }, [nameProduct, category]);
  
  return (
    <UserTemplate>
      <h1>{category ? `Categoria: ${category}` : 'Resultado da busca'}</h1>
      {isLoadingProducts && <ListLoading />}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 justify-items-center gap-y-4">
        {allProducts.map((product) => (
        <CardProduct
          id={product._id}
          key={product._id}
          name={product.name}
          img={product.url1}
          manufacturer={product.manufacturer}
          price={product.price}
        />
        ))}
      </div>

      <p>Total: {allProducts.length} itens</p>
    </UserTemplate>
  );
}