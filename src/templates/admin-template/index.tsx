import type { PropsWithChildren } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import Footer from '../../components/footer/index.tsx';
import Header from '../../components/header';
import { useAuthSessionStore } from '../../hooks/use-auth-session';

type AdminTemplateProps = PropsWithChildren & {};

export default function AdminTemplate(props: AdminTemplateProps) {
  const { token } = useAuthSessionStore();

  const navigate = useNavigate();

  useEffect(() => {
    if (!token) {
      navigate('/');
    }
  }, [token, navigate]);
  
  return (
    <div className="min-h-screen flex flex-col">
        <Header />

        <div className="flex flex-1 flex-col px-4 sm:px-[5%] lg:px-[10%] py-[20px] justify-center">
            {props.children}
        </div>

        <Footer />
    </div>
  );
}