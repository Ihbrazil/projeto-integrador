import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AiOutlineDelete, AiOutlineEdit } from 'react-icons/ai';
import { useAuthSessionStore } from '../../hooks/use-auth-session';
import { useFavorites } from '../../hooks/use-favorites';
import { getApiMyProducts } from '../../pages/user-products/services';
import { confirmAction } from '../../utils/confirm-action';
import { notifications } from '../../utils/notifications';
import { removeApiProduct } from './services';
import type { CardProps } from './types';

export default function CardProductAdmin(props: CardProps) {
  const { token } = useAuthSessionStore();
  const removeFavorite = useFavorites((state) => state.removeFavorite);
  const [isRemoving, setIsRemoving] = useState(false);
  const navigate = useNavigate();

  async function removeProduct() {
    if (isRemoving || !await confirmAction('Excluir Produto', 'Deseja realmente excluir este produto?')) return;

    setIsRemoving(true);
    try {
      await removeApiProduct(props.id, token);
      props.setMyProducts((products) => products.filter((product) => product._id !== props.id));
      removeFavorite(props.id);
      notifications.success('Produto removido com sucesso');
    } catch {
      notifications.error('Erro ao remover produto');
      setIsRemoving(false);
      return;
    }

    try {
      const response = await getApiMyProducts(token);
      props.setMyProducts(response.data);
    } catch {
      notifications.error('Produto removido, mas não foi possível atualizar a lista.');
    } finally {
      setIsRemoving(false);
    }
  }

  return (
    <article className="shadow-md rounded-md p-10 w-[260px] max-w-full flex flex-col justify-center items-center">
      <h1 className="text-center">{props.name}</h1>
      <img src={props.img} alt={props.name} className="w-[100px] mt-2" />
      <div className="flex items-end flex-row">
        <div>
          <p className="w-full mt-3">{props.manufacturer}</p>
          <p className="w-full text-[25px]">R$ {props.price}</p>
        </div>
        <div className="ml-2 flex flex-col gap-1">
          <button type="button" aria-label={`Editar ${props.name}`} onClick={() => navigate(`/form-product-edit/${props.id}`)}>
            <AiOutlineEdit size={25} />
          </button>
          <button type="button" aria-label={`Excluir ${props.name}`} disabled={isRemoving} onClick={removeProduct}>
            <AiOutlineDelete size={25} />
          </button>
        </div>
      </div>
    </article>
  );
}
