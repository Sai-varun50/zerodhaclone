import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Route, Routes} from 'react-router-dom';
import './index.css'; 
import Homepage from './landingpage/home/Homepage';
import Signup from './landingpage/signup/Signup';
import AboutPage from './landingpage/about/AboutPage';
import PricingPage from './landingpage/pricing/PricingPage';
import ProductPage from './landingpage/products/ProductPage';
import SupportPage from './landingpage/support/SupportPage';
import Navbar from './landingpage/Navbar';
import Footer from './landingpage/Footer';
import NotFound from './landingpage/notfound';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
   <Navbar/>
  <Routes>
    <Route path="/" element={<Homepage />} ></Route>
    <Route path="/signup" element={<Signup />} ></Route>
    <Route path="/about" element={<AboutPage />} ></Route>
    <Route path="/pricing" element={<PricingPage />} ></Route>
<Route path="/products" element={<ProductPage />} />
    <Route path="/support" element={<SupportPage />} ></Route>
    <Route path="*" element={<NotFound />} ></Route>
  </Routes>
   <Footer/>
  </BrowserRouter>
);


