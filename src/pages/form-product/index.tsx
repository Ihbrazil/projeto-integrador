import AdminTemplate from '../../templates/admin-template';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useNavigate } from 'react-router-dom';
import { notifications as toast } from '../../utils/notifications';

import RichTextEditor from '../../components/rich-text-editor';
import PriceInput from '../../components/price-input';

import type { FormProduct } from './types';
import { useAuthSessionStore }  from '../../hooks/use-auth-session';
import { saveApiProduct } from './services';
import { productSchema } from './schema';

export default function FormProduct() {
  const navigate = useNavigate();
  const {token} = useAuthSessionStore();

  async function saveProduct(values: FormProduct) {
    
    try {
      await saveApiProduct( values, token);
      toast.success('Produto cadastrado com sucesso');
    } catch (error) {
      toast.error('Erro ao cadastrar produto');
    }
  }

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormProduct>({ resolver: yupResolver(productSchema),
  });

  return (
    <AdminTemplate>
      <form onSubmit={handleSubmit(saveProduct)}>
        <h1 className="text-[25px] mb-4">
          Novo Produto
        </h1>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1">
            <input
              {...register('name')}
              className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
              placeholder="Nome do Produto"
            />

            {errors.name && (
              <span className="text-red-600">
                {errors.name.message}
              </span>
            )}
          </div>

          <div className="flex-1">
            <input
              {...register('manufacturer')}
              className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
              placeholder="Nome do Fabricante"
            />

            {errors.manufacturer && (
              <span className="text-red-600">
                {errors.manufacturer.message}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1">
            <select
              {...register('category')}
              className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
              defaultValue=""
            >
              <option value="" disabled>
                Selecione uma opção
              </option>
              <option value="jogos">Jogos</option>
              <option value="roupas">Roupas</option>
              <option value="veiculos">Veículos</option>
            </select>

            {errors.category && (
              <span className="text-red-600">
                {errors.category.message}
              </span>
            )}
          </div>

          <div className="flex-1">
            <PriceInput control={control} />

            {errors.price && (
              <span className="text-red-600">
                {errors.price.message}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="flex-1">
            <input
              {...register('url1')}
              className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
              placeholder="URL da Imagem 1"
            />

            {errors.url1 && (
              <span className="text-red-600">
                {errors.url1.message}
              </span>
            )}
          </div>

          <div className="flex-1">
            <input
              {...register('url2')}
              className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
              placeholder="URL da Imagem 2"
            />

            {errors.url2 && (
              <span className="text-red-600">
                {errors.url2.message}
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 mb-10">
          <Controller
            name="description"
            control={control}
            defaultValue=""
            render={({ field }) => (
              <RichTextEditor
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          {errors.description && (
            <span className="text-red-600">
              {errors.description.message}
            </span>
          )}
        </div>

        <div className="flex justify-end gap-4 mt-4">
          <button
            type="submit"
            className="bg-primary text-white px-8 py-2 rounded-lg"
          >
            Salvar
          </button>

          <button
            type="button"
            onClick={() => navigate('/my-products')}
            className="bg-white text-primary border border-primary px-8 py-2 rounded-lg"
          >
            Cancelar
          </button>
        </div>
      </form>
    </AdminTemplate>
  );
}