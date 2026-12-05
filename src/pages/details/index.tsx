import UserTemplate from '../../templates/user-template';
import { getApiDetailsProducts } from './services';
import type { Product } from './types';
import { formatPrice } from '../../utils/format-price';

import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';

{/*
import carosel1 from '../../assets/carousel-1.png';
import carosel2 from '../../assets/carousel-2.png';
import carosel3 from '../../assets/carousel-3.png';
*/}

import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { notifications as toast } from '../../utils/notifications';

export default function Details() {

  const params = useParams();
  const id = params?.id;

  const [product, setProduct] = useState<Product>({} as Product);

  async function getDetailsProduct() {
    try {
      const response = await getApiDetailsProducts(id ?? '');
      setProduct(response.data);
    } catch (error) {
      toast.error('Erro ao buscar dados do produto', { toastId: 'product-details-error' });
    }
  }

  useEffect(() => {
    getDetailsProduct();
  }, []);

  return (
    <UserTemplate>
      <p className="text-[30px]">{product.name}</p>
      <div className="flex flex-col md:flex-row mt-10 gap-6 md:gap-10 justify-center">
        <div className="w-full md:w-[40%]">
          <Carousel showThumbs={false}>
            <div>
              <img src={product.url1} alt="Banner 1" />
            </div>
            <div>
              <img src={product.url2} alt="Banner 2" />
            </div>
          </Carousel>
        </div>
        <div>
          <div className="shadow-sm bg-white px-4 sm:px-10 py-2 break-words">
            <p>Informações do vendedor</p>
            <p>{`${product.user?.name || ''}`}</p>
            <p>
              {`${product.user?.city || ''}`}, {`${product.user?.state || ''}`}
            </p>
            <p>{`${product.user?.email || ''}`}</p>
            <p>{`${product.user?.phone || ''}`}</p>
            
          </div>
          <div className="shadow-sm mt-4 bg-white px-4 sm:px-10 py-2">
            <p className="text-[30px]">{formatPrice(product.price)}</p>
          </div>
        </div>
      </div>

      <h3 className="mt-10 text-[20px]">Detalhes do produto</h3>

      <div
        className="mt-3 break-words [&_img]:max-w-full"
        dangerouslySetInnerHTML={{ __html: product.description }}
      ></div>
   </UserTemplate>
  );
}