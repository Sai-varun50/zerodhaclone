import React from 'react'
function Eduaction() {
    return ( 
        <div className='container p-5'>
            <div className='row p-5'>
                <div className='col-6 mb-3'>
                    <img src='media/education.svg' alt='education' className='img-fluid'/>
                </div>
                <div className='col-6 mb-3'>
                        <h1 className='fs-4 mb-5'>Free and open market education</h1>
                    <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
                    <a href='/' className='' style={{textDecoration: 'none', color: '#0D6EFD'}}>Varsity  <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i></a>

                    <p className='mt-3'>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
                    <a href='/' className='' style={{textDecoration: 'none', color: '#0D6EFD'}}>TradingQ&A  <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i></a>
                </div>
            </div>
        </div>
     );
}

export default Eduaction;