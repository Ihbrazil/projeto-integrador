import './styles.css';
import Home from './pages/home';
import ListRecentsProducts from './pages/list-recents-products';
import ListAllProducts from './pages/list-all-products';
import Details from './pages/details';
import SearchResult from './pages/search-result';
import NotFound from './pages/not-found';
import About from './pages/about';
import Contact from './pages/contact';
import Login from './pages/login';
import Register from './pages/register';
import Dashboard from './pages/dashboard';
import UserProducts from './pages/user-products';
import FormProduct from './pages/form-product';
import FormProductEdit from './pages/form-product-edit';
import Favorites from './pages/favorites';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

export default function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <Home />  
    },
    {
      path: '/all-recents-products',
      element: <ListRecentsProducts />
    },
    {
      path: '/all-products',
      element: <ListAllProducts />
    },
    {
      path: '/products/details/:id',
      element: <Details />
    },
    {
      path: '/products/search/:product',
      element: <SearchResult />
    },
    {
      path: '/products/category/:category',
      element: <SearchResult />
    },
    {
      path: '/about',
      element: <About />
    },
    {
      path: '/contact',
      element: <Contact />
    },
    {
      path: '/login',
      element: <Login />
    },
    {
      path: '/register',
      element: <Register />
    },
    {
      path: '/dashboard',
      element: <Dashboard />
    },
    {
      path: '/my-products',
      element: <UserProducts />
    },
    {
      path: '/favorites',
      element: <Favorites />
    },
    {
      path: '/form-product',
      element: <FormProduct />
    },
    {
      path: '/form-product-edit/:id',
      element: <FormProductEdit />
    },
    {
      path: '*',
      element: <NotFound />
    }
  ]);
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer position="top-right" />
    </>
  );
}