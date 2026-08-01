import React from 'react'
function Stats() {
    return ( 
        <div className='container p-3'>
            <div className='row p-5'>
                <div className='col-6 p-5'>
                    <h2 className='fs-4 mb-5'>Trust with confidence</h2>

                    <h3 className='fs-5'>Customer-first always</h3>
                    <p className='fs-5 text-muted'>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>

                    <h3 className='fs-5'>No spam or gimmicks</h3>
                    <p className='fs-5 text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>

                    <h3 className='fs-5'>The Zerodha universe</h3>
                    <p className='fs-5 text-muted'>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>

                    <h3 className='fs-5'>Do better with money</h3>
                    <p className='fs-5 text-muted'>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
                </div>
                <div className='col-6'>
                    <img src='media/ecosystem.png' alt='ecosystem' className='img-fluid ' style={{width: '100%'}}/>
                    <div>
                        <div className='text-center mt-5 mb-3'>
                            <a href='/' className='mx-5' style={{textDecoration: 'none ', color: '#0D6EFD'}}>Explore our products <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i></a>
                            <a href='/' className='mx-5' style={{textDecoration: 'none', color: '#0D6EFD'}}>Learn more <i className="fa-solid fa-arrow-right-long" style={{ color: "#0D6EFD" }}></i></a>
                        </div>

                        
                    </div>
                </div>
            </div>

        </div>
    );
}

export default Stats;