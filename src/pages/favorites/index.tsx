import CardProduct from '../../components/card-product';
import { useFavorites } from '../../hooks/use-favorites';
import UserTemplate from '../../templates/user-template';

export default function Favorites() {
  const favorites = useFavorites((state) => state.favorites);

  return (
    <UserTemplate>
      <h1 className="text-[25px] mb-4">Meus Favoritos</h1>
      {favorites.length === 0 ? (
        <p>Você ainda não adicionou produtos aos favoritos.</p>
      ) : (
        <div className="flex flex-wrap gap-y-4">
          {favorites.map((product) => <CardProduct key={product.id} {...product} />)}
        </div>
      )}
    </UserTemplate>
  );
}
