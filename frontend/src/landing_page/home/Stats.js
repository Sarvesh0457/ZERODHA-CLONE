import React from 'react';
import { Link } from 'react-router-dom';

function Stats() {
    return ( 
        <div className='container p-3'>
            <div className='row p-3'>
                <div className='col-6 p-3'>
                    <h1 className='mb-3'>Trust with confidence</h1>
                    <h2 className='fs-3'>Customer-first always</h2>
                    <p className='text-muted'>Your portfolio, holdings and orders are always clear, so you stay in control of your money.</p>
                    <h2 className='fs-3'>No spam or gimmicks</h2>
                    <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
                    <h2 className='fs-3'>The DhanCore universe</h2>
                    <p className='text-muted'>Not just an app, but a whole ecosystem. Holdings, positions, orders and funds, all in one dashboard.</p>
                    <h2 className='fs-3'>Do better with money</h2>
                    <p className='text-muted'>Clear charts and simple P&L tracking help you understand every trade you make.</p>
                </div>
                <div className='col-6 p-3'>
                    <img src='Media/Images/ecosystem.png' alt='Ecosystem' style={{width:"90%"}}></img>
                    <div className='text-center'>
                        {/* <a href='abc.com' style={{textDecoration:"none"}}>Explore our products &#8594;</a> */}
                        <Link to='/Abc' className='mx-5'>Explore our products &#8594;</Link>
                        <Link to='/Abc'>Try the dashboard &#8594;</Link>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;