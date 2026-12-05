import { create } from 'zustand';
import type { CardProps } from '../components/card-product/types';
import { notifications } from '../utils/notifications';

const storageKey = '@unybay-favorites';

function isFavorite(value: unknown): value is CardProps {
  if (typeof value !== 'object' || value === null) return false;
  const product = value as Record<string, unknown>;
  return typeof product.id === 'string' && typeof product.name === 'string'
    && typeof product.img === 'string' && typeof product.manufacturer === 'string'
    && typeof product.price === 'number' && Number.isFinite(product.price);
}

function readFavorites(raw: string | null): CardProps[] {
  if (raw === null) return [];
  const value: unknown = JSON.parse(raw);
  if (!Array.isArray(value) || !value.every(isFavorite)) {
    throw new Error('Dados de favoritos inválidos');
  }
  return value;
}

function loadFavorites(): CardProps[] {
  try {
    return readFavorites(localStorage.getItem(storageKey));
  } catch (error) {
    console.error('Erro ao carregar favoritos:', error);
    notifications.error('Não foi possível carregar os favoritos.');
    return [];
  }
}

type FavoritesStore = {
  favorites: CardProps[];
  toggleFavorite: (product: CardProps) => void;
  removeFavorite: (id: string) => void;
  updateFavorite: (product: CardProps) => void;
};

export const useFavorites = create<FavoritesStore>((set, get) => {
  function save(favorites: CardProps[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(favorites));
      set({ favorites });
    } catch (error) {
      console.error('Erro ao salvar favoritos:', error);
      notifications.error('Não foi possível salvar os favoritos.');
    }
  }

  return {
    favorites: loadFavorites(),
    toggleFavorite: (product) => {
      const favorites = get().favorites;
      save(favorites.some((item) => item.id === product.id)
        ? favorites.filter((item) => item.id !== product.id)
        : [...favorites, product]);
    },
    removeFavorite: (id) => {
      const favorites = get().favorites;
      if (favorites.some((item) => item.id === id)) {
        save(favorites.filter((item) => item.id !== id));
      }
    },
    updateFavorite: (product) => {
      const favorites = get().favorites;
      if (favorites.some((item) => item.id === product.id)) {
        save(favorites.map((item) => item.id === product.id ? product : item));
      }
    },
  };
});

window.addEventListener('storage', (event) => {
  if (event.key !== storageKey && event.key !== null) return;
  try {
    useFavorites.setState({ favorites: readFavorites(event.newValue) });
  } catch (error) {
    console.error('Erro ao sincronizar favoritos:', error);
    notifications.error('Não foi possível sincronizar os favoritos.');
  }
});
