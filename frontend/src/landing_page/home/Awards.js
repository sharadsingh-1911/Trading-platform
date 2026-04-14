import React from 'react'; 

function Awards() {
    return ( 
        <div className='container mt-5'>
            <div className='row'>
                <div className='col-6 p-5'>
                    {/* .svg image is an image that is created by code and hence there is no resolution issues */}
                    <img src='media/images/largestBroker.svg' />
                </div>
                <div className='col-6 p-5 mt-5'>
                    <h1>Largest stock broker in India</h1>
                    <p className='mb-5 fs-5'>1.6+ crore Zerodha clients contribute to over 15% of all trading volumes in India daily by trading and investing in :</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul>
                        <li>
                            <p className="fs-5">Futures and Options</p>
                        </li>
                        <li>
                            <p className="fs-5">Commodity Derivatives</p>
                        </li>
                        <li>
                            <p className="fs-5">Currency Derivatives</p>
                        </li>
                        
                    </ul>
                        </div>
                        <div className='col-6'>
                            <ul>
                        <li>
                            <p className="fs-5">Stocks & IPOs</p>
                        </li>
                        <li>
                            <p className="fs-5">Direct Mutual Funds</p>
                        </li>
                        <li>
                            <p className="fs-5">Bonds and Govt. Securities</p>
                        </li>
                        
                    </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png' alt='' style={{width:"90"}}/>
                </div>
            </div>
        </div>
    );
}

export default Awards;