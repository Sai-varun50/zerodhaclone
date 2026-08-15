import React from 'react'
function Hero() {
    return ( 
        <div className='container p-5   mb-5'>
            <div className='row p-5  text-center'>
            <h1>Charges</h1>
            <h3 className='text-muted mt-3'>List of all charges and taxes</h3>
            {/* <p>Check out our <a href='/' className='' style={{textDecoration: 'none', color: '#0D6EFD'}}> investment offerings   <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i></a></p> */}
            <div className='col-4 mt-5'>
                <img src='media/pricing-eq.svg' alt='logo'style={{width:"250px"}} />
                <h1 style={{fontSize:"28px"}}>Free equity delivery</h1>
                <p className='text-muted'>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
            </div>
            <div className='col-4 mt-5'>
                <img src='media/other-trades.svg' alt='logo' style={{width:"250px"}}/>
                <h1 style={{fontSize:"28px"}}>Intraday and F&O trades</h1>
                <p className='text-muted'>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>

            </div>
            <div className='col-4 mt-5'>
                                <img src='media/pricing-eq.svg' alt='logo' style={{width:"250px"}}/>
                                <h1 style={{fontSize:"28px"}}>Free direct MF</h1>
                                <p className='text-muted'>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
            </div>
            </div>
        </div>
     );
}

export default Hero;