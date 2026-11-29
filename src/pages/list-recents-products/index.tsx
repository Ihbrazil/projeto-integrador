import CardProduct from '../../components/card-product';
import UserTemplate from '../../templates/user-template';
import { getApiAllProductsRecents } from './services';
import { useEffect, useState } from 'react';
import type { Product } from './types';

export default function ListRecentsProducts() {
  
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  
  async function getAllRecentsProducts() {
    try {
      const response = await getApiAllProductsRecents();
      setAllProducts(response.data);
    } catch (error) {
      alert("Houve um erro ao buscar todosos produtos recentes");
    }
  }

  useEffect(() => {
    getAllRecentsProducts();
  }, []);
  
  return (
    <UserTemplate>
      <h1>Itens Recentes</h1>

      <div className="grid grid-4 lg:grid-cols-5 md:grid-cols-3 sm:grid-cols-2">
        {allProducts.map((product) => (
            <CardProduct
              key={product._id}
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