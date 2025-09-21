import { createBrowserRouter, RouterProvider } from 'react-router';

import './App.css';

import Home from './Pages/Home';
import About from './Pages/About';
import Shop from './Pages/Shop';
import Contact from './Pages/Contact';
import Login from './Pages/Login';
import Registration from './Pages/Registration';
import AppLayout from './Component/Layout/AppLayout';
import ShopDetails from './Pages/ShopDetails';
import ShopingCart from './Pages/ShopingCart';
import Checkout from './Pages/Checkout';

function App() {

    const router = createBrowserRouter([
      {
         path:'/',
         element:<AppLayout />,
         children:[
            {
               path:"",
               element:<Home />
            },
            {
               path:"about",
               element:<About />
            },
            {
               path:"shop",
               element:<Shop />
            },
            {
               path:"shopDetails",
               element:<ShopDetails />
            },
            {
               path:"shopingCart",
               element:<ShopingCart />
            },
            {
               path:"checkout",
               element:<Checkout />
            },
            {
               path:"contact",
               element:<Contact />
            },
            {
               path:"login",
               element:<Login />
            },
            {
               path:"registration",
               element:<Registration />
            },
            
         ],
      },
     
    ])

 return (
      <RouterProvider router={router} />  
 )
}

export default App
