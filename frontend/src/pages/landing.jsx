import React from 'react'
// import "../App.css"
import "../pages/landing.css"
import { Link, useNavigate } from 'react-router-dom'
export default function LandingPage() {


    const router = useNavigate();

    return (
        <div className='landingPageContainer'>
            <nav>
                <div className='navHeader'>
                    <h2>Video Call</h2>
                </div>
                <div  className='navlist'>
                    <p className='join-button' onClick={() => {
                        router("/aljk23")
                    }} >Join Guest</p>
                    <p className='Register-button' onClick={() => {
                        router("/auth")

                    }} >Register</p>
                    <div onClick={() => {
                        router("/auth")

                    }} role='button'>
                        <p className='Login-button'>Login</p>
                    </div>
                </div>
            </nav>


            <div className="landingMainContainer">
                <div>
                    <h1><span style={{ color: "#FF9839" }}>Connect</span> with your loved Ones</h1>

                    <p>Cover a distance by Video Call</p>
                    <div role='button'>
                        <Link to={"/auth"}>Get Started</Link>
                    </div>
                </div>
                <div>

                    <img src="/mobile.png" alt="" />

                </div>
            </div>



        </div>
    )
}
