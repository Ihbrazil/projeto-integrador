import * as Yup from 'yup';

export const productSchema = Yup.object().shape({
  name: Yup.string().trim().required('Campo obrigatório'),
  manufacturer: Yup.string().trim().required('Campo obrigatório'),
  category: Yup.string().required('Campo obrigatório'),
  price: Yup.string()
    .required('Campo obrigatório')
    .matches(/^\d+(?:\.\d{1,2})?$/, 'Valor deve ser numérico'),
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
