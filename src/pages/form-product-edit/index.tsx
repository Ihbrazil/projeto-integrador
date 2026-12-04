import { useEffect } from 'react';
import AdminTemplate from '../../templates/admin-template';
import { Controller, useForm } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'react-toastify';

import RichTextEditor from '../../components/rich-text-editor';

import type { FormProduct } from './types';
import { useAuthSessionStore } from '../../hooks/use-auth-session';

import { editApiProduct } from './services';
import { getApiDetailsProducts } from '../details/services';

const schemaValidation = Yup.object().shape({
  name: Yup.string().trim().required('Campo obrigatório'),
  manufacturer: Yup.string().trim().required('Campo obrigatório'),
  category: Yup.string().required('Campo obrigatório'),
  price: Yup.string()
    .required('Campo obrigatório')
    .matches(/^\d+(?:[.,]\d+)?$/, 'Valor deve ser numérico'),
  url1: Yup.string().trim().required('Campo obrigatório'),
  url2: Yup.string().trim().required('Campo obrigatório'),
  description: Yup.string()
    .required('Campo obrigatório')
    .test(
      'description-required',
      'Campo obrigatório',
      (value) => Boolean(value.replace(/<[^>]*>/g, '').trim())
    ),
});

export default function FormProductEdit() {
  const navigate = useNavigate();

  const { id = '' } = useParams();

  const { token } = useAuthSessionStore();

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormProduct>({
    resolver: yupResolver(schemaValidation),
    defaultValues: {
      name: '',
      manufacturer: '',
      category: '',
      price: '',
      url1: '',
      url2: '',
      description: '',
    },
  });

  async function getProductById() {
    try {
      const response = await getApiDetailsProducts(id);

      const product = response.data;

      reset({
        name: product.name,
        manufacturer: product.manufacturer,
        category: product.category,
        price: String(product.price),
        url1: product.url1,
        url2: product.url2,
        description: product.description,
      });
    } catch (error) {
      toast.error('Erro ao buscar produto');
    }
  }

  useEffect(() => {
    if (id) {
      getProductById();
    }
  }, [id]);

  async function saveProduct(values: FormProduct) {
    try {
      await editApiProduct(values, token, id);

      toast.success('Produto editado com sucesso');

      navigate('/my-products');
    } catch (error) {
      toast.error('Erro ao editar produto');
    }
  }

  return (
    <AdminTemplate>
      <form onSubmit={handleSubmit(saveProduct)}>
        <h1 className="text-[25px] mb-4">
          Editar Produto
        </h1>

        <div className="flex gap-2">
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

        <div className="flex gap-2">
          <div className="flex-1">
            <select
              {...register('category')}
              className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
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
            <input
              {...register('price')}
              className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
              placeholder="Preço"
              inputMode="decimal"
            />

            {errors.price && (
              <span className="text-red-600">
                {errors.price.message}
              </span>
            )}
          </div>
        </div>

        <div className="flex gap-2">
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