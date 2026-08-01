import React from 'react'
import Hero from './Hero';
import LeftSection from './LeftSection';
import RightSection from './RightSection';
// import Footer from '../Footer';
// import Navbar from '../Navbar';
import OpenAccount from '../OpenAccount';
function ProductPage() {
    return ( 
        <>
        {/* <Navbar/> */}
        <Hero/>
        <LeftSection/>
        <RightSection/>
        <OpenAccount/>
        {/* <Footer/> */}
        </>
     );
}

export default ProductPage;