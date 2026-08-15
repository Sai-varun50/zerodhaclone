import React from 'react'
function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlayLink,
  appStoreLink,
}) { 
    return ( 
        <div className='container p-5 '>
            <div className='row  '>
                <div className='col-6'>
                    <img src={imageURL} className='img-fluid mb-5' alt={productName} />
                </div>
                <div className='col-6 p-5 mb-5'>
                    <h1>{productName}</h1>
                    <p className='text-muted mt-3 '>{productDescription}</p>
                    <div>
                    <a href={tryDemo} className=''>Try Demo <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i></a>
                    <a href={learnMore} className='' style={{ marginLeft: '80px' }}>Learn More <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i>    </a>
                        
                    </div>
                    <div className='mt-3 '> 
                    <a href={googlePlayLink} className=''><img src="media/googlePlayBadge.svg" className='img-fluid' alt="Google Play" /></a>
                    <a href={appStoreLink} className=''><img src="media/appStoreBadge.svg" className='img-fluid' alt="App Store" style={{ marginLeft: '50px' }} /></a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default LeftSection;