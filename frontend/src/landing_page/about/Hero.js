import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return ( 
        <div className='container p-5'>
            <div className='row text-center my-5'>
                <h1 className='fs-3'>Investing should be simple, transparent and affordable. <br /> DhanCore is built to make that happen.</h1>
            </div>
            <hr />
            <div className='row text-right my-5' style={{lineHeight:"1.8", fontSize:"1.2em", opacity:"0.9"}}>
                <div className='col-6 p-5 my-5'>
                    <p>
                        DhanCore started with one goal: to remove the barriers that traders and investors face in terms of cost, support and technology. The name comes from "Dhan", meaning wealth, and "Core", because managing your wealth should sit at the core of a good platform.
                    </p>
                    <p>
                        Low, transparent pricing and in-house technology are at the centre of everything we build.
                    </p>
                    <p>
                        From the landing page to the trading dashboard, every part of DhanCore is designed to be fast, secure and easy to use.
                    </p>
                </div>
                <div className='col-6 p-5 my-5'>
                    <p>
                        In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors.
                    </p>
                    <p>
                        <Link to='/Abc'>DhanCore Labs</Link> is where we try out new ideas to make investing better.
                    </p>
                    <p>
                        And yet, we are always up to something new every day. Catch up on the latest updates on our blog or see what the media is saying about us or learn more about our business and product philosophies.
                    </p>
                </div>
            </div>
        </div>
     );
}

export default Hero;