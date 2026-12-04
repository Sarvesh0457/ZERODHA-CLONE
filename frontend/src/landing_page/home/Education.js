import React from 'react';
import { Link } from 'react-router-dom';

function Education() {
    return ( 
        <div className='container p-5 my-4'>
            <div className='row'>
                <div className='col-6 '>
                    <div className='d-flex align-items-center justify-content-center mx-auto rounded-circle' style={{width:"320px", height:"320px", background:"#eff6ff"}}><i className='fa-solid fa-graduation-cap' style={{fontSize:"8rem", color:"#2563eb"}}></i></div>
                </div>
                <div className='col-6'>
                    <h1 className='mb-5'>Free and open market education</h1>
                    <p>DhanCore Learn: free lessons on the stock market, from the basics to advanced trading.</p>
                    <Link to='/Abc'>DhanCore Learn &#8594;</Link>
                    <p className='mt-5'>DhanCore Community: ask questions and talk about markets with other investors.</p>
                    <Link to='/Abc'>DhanCore Community &#8594;</Link>
                </div>
            </div>
        </div>
     );
}

export default Education;