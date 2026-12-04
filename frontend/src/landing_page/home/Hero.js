import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import AuthContext from "../Context/AuthContext";

function Hero() {
    const {user } = useContext(AuthContext);

    return ( 
        <div className='container p-4 my-3'>
            <div className='row text-center'>
                <img src='Media/Images/dashboardPreview.png' alt='DhanCore dashboard preview' className='dc-preview mx-auto mb-3' style={{width:"85%", padding:0}} />
                <h1 className='mt-5 fw-bold'>Invest in everything</h1>
                <p className='text-muted fs-5 mb-4'>Online platform to invest in stocks, derivatives, mutual funds, and more</p>
                {!user ? (<Link to="/Signup"><button type='button' className='btn btn-primary cta-btn px-4 py-2 fs-5 mb-5'>Sign up now</button></Link>) : (<></>)}
            </div>
        </div>
     );
}

export default Hero;