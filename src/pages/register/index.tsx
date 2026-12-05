import AuthTemplate from '../../templates/auth-template';
import * as Yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import { InputMask } from '@react-input/mask';
import { useNavigate } from 'react-router-dom';
import type { RegisterForm } from './types';
import { notifications as toast } from '../../utils/notifications';



import { registerUser } from './services';

const schemaValidation = Yup.object().shape({
  name: Yup.string().trim().required('Campo obrigatório'),
  email: Yup.string()
    .trim()
    .email('Digite um e-mail válido')
    .required('Campo obrigatório'),
  phone: Yup.string()
    .required('Campo obrigatório')
    .matches(/^\(\d{2}\) \d{5}-\d{4}$/, 'Digite um telefone completo'),
  city: Yup.string().trim().required('Campo obrigatório'),
  state: Yup.string().trim().required('Campo obrigatório'),
  password: Yup.string()
    .min(6, 'Senha deve possuir pelo menos 6 caracteres')
    .required('Campo obrigatório'),
});

export default function Register() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterForm>({ resolver: yupResolver(schemaValidation) });

  async function createUser(values: RegisterForm) {
    try {
        const response = await registerUser(values);
        console.log(response.data);
        reset();
        toast.success('Usuário cadastrado com sucesso');
    } catch (error) {
        toast.error('Não foi possível cadastrar usuário. Tente mais tarde.');
    }
  }

  return (
    <AuthTemplate>
      <form
            className="bg-gray-400 p-5 rounded-lg w-full max-w-[400px] self-center"
            onSubmit={handleSubmit(createUser)}
        >
            <h1 className="text-center text-[25px] font-bold">Unybay</h1>

            <p className="text-center my-3">Cadastre-se</p>

            <div>
                <input
                    {...register('name')}
                    className="w-full border-2 h-[40px] px-2 rounded-md"
                    placeholder="Digite seu nome"
                />
                {errors.name && <span className="text-red-700">{errors.name.message}</span>}
            </div>

            <div>
                <input
                    {...register('email')}
                    className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
                    placeholder="Digite seu email"
                />
                {errors.email && <span className="text-red-700">{errors.email.message}</span>}
            </div>

            <div>
                <InputMask
                    {...register('phone')}
                    mask="(__) _____-____"
                    replacement={{ _: /\d/ }}
                    type="tel"
                    className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
                    placeholder="Digite seu telefone"
                />
                {errors.phone && <span className="text-red-700">{errors.phone.message}</span>}
            </div>

            <div>
                <input
                    {...register('city')}
                    className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
                    placeholder="Digite sua cidade"
                />
                {errors.city && <span className="text-red-700">{errors.city.message}</span>}
            </div>

            <div>
                <input
                    {...register('state')}
                    className="w-full border-2 mt-2 h-[40px] px-2 rounded-md"
                    placeholder="Digite seu estado"
                />
                {errors.state && <span className="text-red-700">{errors.state.message}</span>}
            </div>

            <div>
                <input
                    {...register('password')}
                    type="password"
                    className="w-full border-2 h-[40px] px-2 rounded-md mt-3"
                    placeholder="Digite sua senha"
                />
                {errors.password && <span className="text-red-700">{errors.password.message}</span>}
            </div>

            <button className="mt-4 bg-primary w-full h-[40px] text-white" type="submit"
            >
                Cadastrar
            </button>

            <div className="flex justify-center items-center">
                <button
                    className="mt-4 self-center"
                    onClick={() => navigate("/login")}
                >  
                    Entrar
                </button>
            </div>
        </form>
    </AuthTemplate>
  );
}