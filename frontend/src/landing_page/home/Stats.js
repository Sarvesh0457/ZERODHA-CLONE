import React from 'react';

function Stats() {
    return ( 
        <div className='container p-3'>
            <div className='row p-3'>
                <div className='col-6 p-3'>
                    <h1 className='mb-3'>Trust with confidence</h1>
                    <h2 className='fs-5 fw-semibold mt-4'>Customer-first always</h2>
                    <p className='text-muted'>Your portfolio, holdings and orders are always clear, so you stay in control of your money.</p>
                    <h2 className='fs-5 fw-semibold mt-4'>No spam or gimmicks</h2>
                    <p className='text-muted'>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like.</p>
                    <h2 className='fs-5 fw-semibold mt-4'>The DhanCore universe</h2>
                    <p className='text-muted'>Not just an app, but a whole ecosystem. Holdings, positions, orders and funds, all in one dashboard.</p>
                    <h2 className='fs-5 fw-semibold mt-4'>Do better with money</h2>
                    <p className='text-muted'>Clear charts and simple P&L tracking help you understand every trade you make.</p>
                </div>
                <div className='col-6 p-3 d-flex flex-column justify-content-center'>
                    <div className='row g-3'>
                        <div className='col-6'>
                            <div className='feature-card'>
                                <i className='fa-solid fa-briefcase'></i>
                                <h5>Holdings</h5>
                                <p>Track every stock you own with P&L at a glance.</p>
                            </div>
                        </div>
                        <div className='col-6'>
                            <div className='feature-card'>
                                <i className='fa-solid fa-chart-line'></i>
                                <h5>Positions</h5>
                                <p>See your open intraday and F&O positions.</p>
                            </div>
                        </div>
                        <div className='col-6'>
                            <div className='feature-card'>
                                <i className='fa-solid fa-list-check'></i>
                                <h5>Orders</h5>
                                <p>Place buy and sell orders in one click.</p>
                            </div>
                        </div>
                        <div className='col-6'>
                            <div className='feature-card'>
                                <i className='fa-solid fa-wallet'></i>
                                <h5>Funds</h5>
                                <p>Check your margin and available balance.</p>
                            </div>
                        </div>
                    </div>
                    <div className='text-center mt-4'>
                        <a href='/dashboard' className='fw-semibold'>Try the dashboard &#8594;</a>
                    </div>
                </div>
            </div>
        </div>
     );
}

export default Stats;