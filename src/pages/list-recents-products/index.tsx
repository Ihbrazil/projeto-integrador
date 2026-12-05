import CardProduct from '../../components/card-product';
import ListLoading from '../../components/list-loading';
import UserTemplate from '../../templates/user-template';
import { getApiAllProductsRecents } from './services';
import { useEffect, useState } from 'react';
import type { Product } from './types';
import { notifications as toast } from '../../utils/notifications';

export default function ListRecentsProducts() {
  
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoadingRecents, setIsLoadingRecents] = useState(false);
  
  async function getAllRecentsProducts() {
    setIsLoadingRecents(true);
    try {
      ;
      const response = await getApiAllProductsRecents();
      setAllProducts(response.data);
    } catch (error) {
      toast.error("Houve um erro ao buscar todos os produtos recentes", { toastId: 'all-recents-error' });
    }
    setIsLoadingRecents(false);
  }

  useEffect(() => {
    getAllRecentsProducts();
  }, []);
  
  return (
    <UserTemplate>
      <h1>Itens Recentes</h1>
      {isLoadingRecents && <ListLoading />}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 justify-items-center gap-y-4">
        {allProducts.map((product) => (
            <CardProduct
              key={product._id}
              id={product._id}
              name={product.name}
              img={product.url1}
              manufacturer={product.manufacturer}
              price={product.price}
            />
          ))}
      </div>
    </UserTemplate>
  );
}