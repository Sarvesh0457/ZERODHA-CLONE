import React, { useContext } from "react";
import { Link } from "react-router-dom";
import AuthContext from "./Context/AuthContext";

function OpenAccount() {
  const {user } = useContext(AuthContext);

  return (
    <div className="container p-4 my-3">
      <div className="row text-center">
        <h1 className="mt-5 fw-bold">Open a DhanCore account</h1>
        <p className="text-muted fs-5 mb-4">Modern platform and apps, &#8377;0 investments, and flat &#8377;20 intraday and F&O trades.</p>
        {!user ? (<Link to="/Signup"><button type='button' className='btn btn-primary cta-btn px-4 py-2 fs-5 mb-5'>Sign up now</button></Link>) : (<></>)}
      </div>
    </div>
  );
}

export default OpenAccount;
