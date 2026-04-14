import React from 'react';

function Hero() {
    return ( 
        <section className='container-fluid' id='supportHero'>
            <div className='p-5 ' id='supportWrapper'>
                <h3>Support portal</h3>
                <a href='' className='fs-5'>Track tickets</a>
            </div>
            <div className='row p-5'>
                <div className='col-6  p-5 '>
                    <h1>Search for an answer or browse help topics to create ticket</h1>
                    <input placeholder='e.g. How do i activate F&O'/> 
                    <br />
                    <a href='' className='fs-5'>Track account opening</a>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    <a href=''className='fs-5'>Track segment activation</a>
                    &nbsp;&nbsp;&nbsp;&nbsp; <br />
                    <a href='' className='fs-5'>Intraday margins</a>
                    &nbsp;&nbsp;&nbsp;&nbsp;
                    <a href='' className='fs-5'>Kite user mannual</a>
                </div>
                <div className='col-6  p-5 ml-5'>
                    <h1>Featured</h1>
                    <ol>
                        <li><a href='' className='fs-5'> Current Takeovers and Delistings</a></li>
                        <li><a href='' className='fs-5'> Latest intraday leverages</a></li>
                    </ol>
                    
                </div>
            </div>
        </section>
     );
}

export default Hero;