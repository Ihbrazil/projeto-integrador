import CardProduct from '../../components/card-product';
import UserTemplate from '../../templates/user-template';
import { useEffect, useState } from 'react';
import { getApiAllProducts, getApiAllProductsOrdered } from './services';
import type { Product } from './types';
import ListLoading from '../../components/list-loading';
import { notifications as toast } from '../../utils/notifications';

export default function ListAllProducts() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoadingRecents, setIsLoadingRecents] = useState(false);
  const [isLoadingOrdered, setIsLoadingOrdered] = useState(false);

  async function getAllProducts() {
    setIsLoadingRecents(true);
    try {
      const response = await getApiAllProducts();

      setAllProducts(response.data);
    } catch (error) {
      toast.error("Houve um erro ao buscar os produtos recentes", { toastId: 'all-products-error' });
    } finally {
      setIsLoadingRecents(false);
    }
  }

  async function getAllOrderProducts(typeOrder: 'ascending' | 'descending') {
    setAllProducts([]);
    setIsLoadingOrdered(true);
    try {
      const response = await getApiAllProductsOrdered(typeOrder);
      setAllProducts(response.data);
    } catch (error) {
      toast.error("Houve um erro ao buscar os produtos ordenados", { toastId: 'ordered-products-error' });
    } finally {
      setIsLoadingOrdered(false);
    }
  }

  useEffect(() => {
    getAllProducts();
  }, []);

  return (
    <UserTemplate>
      <h1>Todos os Produtos</h1>
      <div>
        <p>
          Ordenar por:{" "}
          <button
            className="text-primary"
            onClick={() => getAllOrderProducts('ascending')}
          >
            Menor preço
          </button>{" "}
          |{" "}
          <button
            className="text-primary"
            onClick={() => getAllOrderProducts('descending')}
          >
            Maior preço
          </button>
        </p>
      </div>
      {(isLoadingRecents || isLoadingOrdered) && <ListLoading />}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 justify-items-center gap-y-4">
        {
          allProducts.map((product) => (
            <CardProduct
              key={product._id}
              id={product._id}
              name={product.name}
              img={product.url1}
              manufacturer={product.manufacturer}
              price={product.price}
            />
          ))
        }
      </div>
    </UserTemplate>
  );
}