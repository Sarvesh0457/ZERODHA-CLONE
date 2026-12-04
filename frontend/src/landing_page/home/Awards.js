import React from 'react';

function Awards() {
    return ( 
        <div className='container my-3 py-3'>
            <div className='row'>
                <div className='col-6 p-5'>
                    <img src='./media/images/largestBroker.svg' alt='Largest-Broker' ></img>
                </div>
                <div className='col-6 p-5 mt-3'>
                    <h1>One platform for every investment</h1>
                    <p className='mb-5'>With DhanCore you can track, trade and invest across:</p>
                    <div className='row'>
                        <div className='col-6'>
                            <ul className='d-grid row-gap-3'>
                                <li>Futures and Options</li>
                                <li>Commodity derivatives</li>
                                <li>Currency derivatives</li>
                            </ul>
                        </div>
                        <div className='col-6'>
                            <ul className='d-grid row-gap-3'>
                                <li>Stocks & IPOs</li>
                                <li>Direct mutual funds</li>
                                <li>Bonds and Govt. Securities</li>
                            </ul>
                        </div>
                    </div>
                    <img src='media/images/pressLogos.png' alt='Press-Logos' style={{width:"90%"}} ></img>
                </div>
            </div>
        </div>
     );
}

export default Awards;