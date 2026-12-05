import { Link } from 'react-router-dom';
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';
import { useFavorites } from '../../hooks/use-favorites';
import type { CardProps } from './types';

export default function CardProduct(props: CardProps) {
  const isFavorite = useFavorites((state) => state.favorites.some((item) => item.id === props.id));
  const toggleFavorite = useFavorites((state) => state.toggleFavorite);

  return (
    <article className="relative shadow-md mx-2 w-[260px] max-w-full rounded-md">
      <Link
        to={`/products/details/${props.id}`}
        className="p-10 flex flex-col justify-center items-center"
      >
        <h1 className="text-center">{props.name}</h1>
        <img src={props.img} alt={props.name} className="w-[100px] mt-2" />
        <p className="w-full mt-3">{props.manufacturer}</p>
        <p className="w-full text-[25px]">R$ {props.price}</p>
      </Link>
      <button
        type="button"
        onClick={() => toggleFavorite(props)}
        aria-label={`${isFavorite ? 'Remover' : 'Adicionar'} ${props.name} ${isFavorite ? 'dos' : 'aos'} favoritos`}
        aria-pressed={isFavorite}
        className="absolute top-2 right-2 p-2 text-red-600"
      >
        {isFavorite ? <AiFillHeart size={24} /> : <AiOutlineHeart size={24} />}
      </button>
    </article>
  );
}
