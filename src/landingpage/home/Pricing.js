import React from 'react'
function Pricing() {
    return ( 
        <div className='container p-5'>
            <div className='row p-5'>
                <div className='col-6 mb-3'>
                    {/* <img src='media/pricing.svg' alt='pricing' className='img-fluid'/> */}
                    <h1 className='fs-4 mb-5'>Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='/' className='' style={{textDecoration: 'none', color: '#0D6EFD'}}>See Pricing  <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i></a>
                </div>
        
                <div className='col-6'>
                    <div className='row'>
                        <div className='col-4 p-3'> 
                            <img src='media/pricing-eq.svg' alt='pricing' className='img-fluid'/>
                            <p className="ms-3 mb-0">
                                Free account opening
                         </p>
                        </div>
                        <div className='col-4 p-3'>
                            <img src='media/pricing-eq2.svg' alt='pricing' className='img-fluid'/>
                            <p className="ms-3 mb-0">
                                    Free equity delivery
                                and direct mutual funds              
                          </p>
                        </div>
                        <div className='col-4 p-3'>
                            <img src='media/other-trades.svg' alt='pricing' className='img-fluid'/>
                            <p className="ms-3 mb-0">
                                Intraday and
                                F&O                           
                                 </p>
                        </div>
                    </div>
                
                </div>
            </div>
        </div>
     );
}

export default Pricing;