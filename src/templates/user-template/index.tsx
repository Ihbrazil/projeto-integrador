import type { PropsWithChildren } from 'react';
import Footer from '../../components/footer/index.tsx';
import Header from '../../components/header/index.tsx';

import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';

type UserTemplateProps = PropsWithChildren & {};


export default function UserTemplate(props: UserTemplateProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
        <div className="flex flex-1 flex-col px-4 sm:px-[5%] lg:px-[10%] py-[20px]">
          {props.children}
        </div>
      <Footer />
    </div>
  );
}