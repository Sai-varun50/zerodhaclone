import React from 'react'
function Awards() {
    return ( 
    <div className="container p-5">
            <div className='row '>
                <div className='col-6 p-5'>
                    <img src='media/largestBroker.svg' alt='largest broker' className='img-fluid'/>
                </div>
                <div className='col-6 p-5 '>
                    <h1 className=''>Largest Stock broker in India</h1>
                    <p className='fs-5 mb-5'>Zerodha is the largest stock broker in India with over 6 million clients.</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                        <li>
                            <p>Futures and Options</p>
                        </li>
                        <li>
                            <p>Commodity derivatives</p>
                        </li>
                        <li>
                            <p>Currency derivatives</p>
                        </li>
                    </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                        <li>
                            <p>Stock & IPOs</p>
                        </li>
                        <li>
                            <p>Direct mutual funds</p>
                        </li>
                        <li>
                            <p>Bonds and Govt.Securities</p>
                        </li>
                    </ul>
                        </div>

                    </div>
                    <img src='media/pressLogos.png' alt='awards' className='img-fluid mt-4'/>
                </div>
            </div>
    </div>);
}

export default  Awards;