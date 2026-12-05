import CardProductAdmin from '../../components/card-product-admin';
import AdminTemplate from '../../templates/user-template';
import { useNavigate } from 'react-router-dom';

import { getApiMyProducts } from './services';
import { useAuthSessionStore } from '../../hooks/use-auth-session';
import { notifications as toast } from '../../utils/notifications';
import { useEffect, useState } from 'react';
import type { Product } from './types';

export default function UserProducts() {
  const navigate = useNavigate();

  const { token } = useAuthSessionStore();

  const [myProducts, setMyProducts] = useState<Product[]>([]);

  async function getMyProducts() {
    try {
      const response = await getApiMyProducts(token);
      setMyProducts(response.data);
    } catch (error) {
      toast.error('Erro ao buscar produtos do usuário', { toastId: 'user-products-error' });
    }
  }

  useEffect(() => {
    getMyProducts();
  }, []);
  
  return (
    <AdminTemplate>
        <div className="flex flex-wrap justify-between items-center gap-2">
            <h1 className="text-[25px] mb-4">Meus Anúncios</h1>

            <button
              onClick={() => navigate("/form-product")}
              className="text-white rounded-md bg-secondary px-8 py-2" >
                Criar Anúncio
            </button>
        </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 justify-items-center gap-4">
        {myProducts.map((product) => (
        <CardProductAdmin
          key={product._id}
          id={product._id}
          img={product.url1}
          name={product.name}
          manufacturer={product.manufacturer}
          price={product.price}
          setMyProducts={setMyProducts}
        />
        ))}
      </div>

      <p className="text-right">Total: {myProducts.length} ítens</p>
    </AdminTemplate>
  );
}