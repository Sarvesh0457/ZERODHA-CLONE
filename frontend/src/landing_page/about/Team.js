import React from 'react';

function Team() {
    return (
        <>
            <div className='container'>
                <div className='row p-3 mb-5 border-top'>
                    <h1 className='text-center'>People</h1>
                </div>
                <div className='row p-3 mb-5'>
                    <div className='col-6 text-center'>
                        <div
                            className='d-flex align-items-center justify-content-center mx-auto bg-primary text-white fw-bold'
                            style={{ borderRadius: "100%", width: "200px", height: "200px", fontSize: "5rem" }}
                        >
                            S
                        </div>
                        <h4 className='mt-5'>Sarvesh</h4>
                        <h6>Creator &amp; Full-Stack Developer</h6>
                    </div>
                    <div className='col-6'>
                        <p>
                            Sarvesh designed and built DhanCore from scratch as a full-stack project, covering the landing site, the trading dashboard and the backend API.
                        </p>
                        <p>The project uses React, Node.js, Express and MongoDB, with JWT-based authentication shared across apps.</p>
                        <p>
                            Connect on <a href='https://github.com/Sarvesh0457' target='_blank' rel='noopener noreferrer'>GitHub</a>
                        </p>
                    </div>
                </div>
            </div>
        </>
     );
}

export default Team;
