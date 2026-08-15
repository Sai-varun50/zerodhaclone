import React from 'react'
function Universe() {
    return ( 
         <div className='container p-5  '>
            <div className='row align-items-center text-center '>
                <h1>The Zerodha Universe</h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
   
            
                <div className='col-4 mb-5'> 
                    <img src="media/smallcaseLogo.png" alt='education' />
                    <p></p>
                </div>
                <div className='col-4 mb-5'> 
                    <img src="media/streakLogo.png"  alt='education' style={{width:"160px"}}/>
                </div>
                <div className='col-4 mb-5'> 
                     <img src="media/goldenpiLogo.png"alt='education'style={{width:"160px"}}/>
                </div>
                <div className='col-4 mb-5'> 
                    <img src="media/dittoLogo.png" alt='education' style={{width:"160px"}}/>
                    <p>
                    </p>
                </div>
                <div className='col-4 mb-5'> 
                    <img src="media/streakLogo.png"  alt='education' style={{width:"100px"}}/>
                </div>
                <div className='col-4 mb-5'> 
                     <img src="media/sensibullLogo.svg"alt='education' style={{width:"200px"}}/>

                </div>
                                 <button style={{width:"25%" , margin: "0 auto"}} className='btn btn-primary p-3 fs-5 mb-5'>Sign Up for free</button>
            </div>
        </div>
     );
}

export default Universe;