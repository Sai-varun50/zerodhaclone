import React from 'react'
function Hero() {
    return ( 
    <div className="container p-5 mb-5">
        <div className='row text-center'>
            <img src='media/homeHero.png' className='img-fluid mb-5' style={{width:'750px' , margin:'0 auto'}} alt='hero'/>
            <h1 className='mt-5'>
                Invest in everything
            </h1>
            <p className='mt-3 fs-4'>
                Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
            </p>
            <button style={{width:"25%" , margin: "0 auto"}} className='btn btn-primary p-3 fs-5 mb-5'>Sign Up for free</button>
        </div>

    </div> );
}

export default Hero;