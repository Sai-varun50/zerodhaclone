import React from 'react'
function Hero() {
    return ( 
        <div className='container p-5  border-bottom mb-5'>
            <div className='row p-5 mb-5 text-center'>
            <h1>Zerodha Products</h1>
            <h3 className='text-muted mt-3'>Sleek, modern, and intuitive trading platforms</h3>
            <p>Check out our <a href='/' className='' style={{textDecoration: 'none', color: '#0D6EFD'}}> investment offerings   <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i></a></p>
            </div>
        </div>

    );
}

export default Hero;