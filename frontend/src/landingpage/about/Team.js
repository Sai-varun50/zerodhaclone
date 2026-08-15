import React from 'react'
function Team() {
    return ( 
        <div className='container p-0 '>
              <div className='row p-5  mb-0 '>
                    
                        <h2 className=' text-center  ' >People</h2>
                       

                    
              </div>
         <div className='row p-5    fs-6 '>
                    <div className='col-6 p-6 align-items-end  text-center ' >
                        <img src='media/nithinKamath.jpg' alt='nithin kamath' className=' mb-4' style={{width:'60%' ,borderRadius: '100%' ,padding: '0,auto' }} />
                        <h4>Nithin Kamath</h4>
                        <h5>Founder & CEO</h5>
                       </div>


                    <div className='col-6 p-5'>
                        <p className='fs-5 mb-6'>
                           Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.
                        </p>
                        <p className='fs-5 mb-6'    >
                            He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).
                        </p>
                        <p className='fs-5 mb-6'>
                           Playing basketball is his zen.
                        </p>
                        <p className='fs-5 mb-6' >
                          Connect on  <a href='/' style={{textDecoration: 'none', color: '#0D6EFD'}}> Homepage / TradingQnA / Twitter</a>
                        </p>
                    </div>
                        

                    
                      </div>
                      </div>
     );
}

export default Team;