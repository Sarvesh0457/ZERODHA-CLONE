import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-top" style={{backgroundColor:"rgb(250,250,250"}}>
    <div className="container mt-5" style={{width:"100%"}}>
      <div className="row mt-5">
        <div className="col-4">
          <img
            src="Media/Images/logo.png"
            alt="DhanCore Logo"
            style={{ width: "45%", marginLeft: "-3%" }}
          ></img>
          <p>
            &copy; 2026 DhanCore. <br />
            All rights reserved.
          </p>
          <div className="text-muted p-3">
            <i className="fa-brands fa-x-twitter"></i>
          <i className="fa-brands fa-square-facebook"></i>
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-linkedin-in"></i>
          </div>
          <div className="text-muted p-3 border-top" style={{width:"70%"}}>
            <i className="fa-brands fa-youtube"></i>
            <i className="fa-brands fa-whatsapp"></i>
            <i className="fa-brands fa-telegram"></i>
          </div>
        </div>
        <div className="col-2">
          <h3>Account</h3>
          <Link to='/Abc'>NRI demat account</Link>
          <br />
          <Link to='/Abc'>Commodity</Link>
          <br />
          <Link to='/Abc'>Dematerialisation</Link>
          <br />
          <Link to='/Abc'>Fund transfer</Link>
          <br />
          <Link to='/Abc'>MTF</Link>
          <br />
          <Link to='/Abc'>Referral program</Link>
          <br />
        </div>
        <div className="col-2">
          <h3>Support</h3>
          <Link to='/Abc'>Contact us</Link>
          <br />
          <Link to='/Abc'>Support portal</Link>
          <br />
          <Link to='/Abc'>How to file a complaint?</Link>
          <br />
          <Link to='/Abc'>Status of your complaints</Link>
          <br />
          <Link to='/Abc'>Bulletin</Link>
          <br />
          <Link to='/Abc'>Circular</Link>
          <br />
          <Link to='/Abc'>Z-Connect blog</Link>
          <br />
          <Link to='/Abc'>Downloads</Link>
          <br />
        </div>
        <div className="col-2">
          <h3>Company</h3>
          <Link to='/Abc'>About</Link>
          <br />
          <Link to='/Abc'>Philosophy</Link>
          <br />
          <Link to='/Abc'>Press & media</Link>
          <br />
          <Link to='/Abc'>Careers</Link>
          <br />
          <Link to='/Abc'>DhanCore Cares (CSR)</Link>
          <br />
          <Link to='/Abc'>DhanCore.tech</Link>
          <br />
          <Link to='/Abc'>Open source</Link>
          <br />
        </div>
        <div className="col-2">
          <h3>Quick links</h3>
          <Link to='/Abc'>Upcoming IPOs</Link>
          <br />
          <Link to='/Abc'>Brokerage charges</Link>
          <br />
          <Link to='/Abc'>Market holidays</Link>
          <br />
          <Link to='/Abc'>Economic calendar</Link>
          <br />
          <Link to='/Abc'>ZCalculators</Link>
          <br />
          <Link to='/Abc'>Markets</Link>
          <br />
          <Link to='/Abc'>Sectors</Link>
          <br />
        </div>
      </div>
      <div className="mt-5 text-muted" style={{fontSize:"12px"}}>
        <p>
          Investments in securities market are subject to market risks; read all
          the related documents carefully before investing.
        </p>
        <p>
          DhanCore is a portfolio project built for learning purposes. It is
          not a registered broker, and no real trades or payments are made.
        </p>
      </div>
    </div>
    </footer>
  );
}

export default Footer;
