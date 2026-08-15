import React from 'react'
function RightSection(
    {
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlayLink,
  appStoreLink,
}
) {
    return (
         <div className='container p-5  '>
            <div className='row align-items-center '>
                
                <div className='col-6 p-5 mb-5'>
                    <h1>{productName}</h1>
                    <p className='text-muted mt-5 ' style={{paddingRight: '20px'}}>{productDescription}</p>
                    
                    <a href={learnMore} className=''>Learn More <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i>    </a>
                        
                    
                    
                </div>
                <div className='col-6 mb-5'> 
                    <img src={imageURL} className='img-fluid mb-5' alt={productName} />
                </div>
            </div>
        </div>
    );
}

export default RightSection;