import React from 'react';
import { Link } from 'react-router-dom';

function Education() {
    return ( 
        <div className='container p-5 my-4'>
            <div className='row'>
                <div className='col-6 '>
                    <img src='Media/Images/education.svg' alt='DhanCore Learn' style={{width:"85%"}}></img>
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