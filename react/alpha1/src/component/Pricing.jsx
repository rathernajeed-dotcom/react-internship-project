import React from 'react'
import Navbar from '../component/Navbar'
import "./Pricing.css" 
import Footer from '../component/Footer'

const Pricing = () => {
  return (
    <div>
        <Navbar/>
        <div className='believe'>
            <h2>Charges</h2>
            <p>List of all charges and taxes</p>
        </div>

        <div className='think'>
            <div className='think1'>
                <img src="https://zerodha.com/static/images/pricing-eq.svg" width={250}></img>
                <h2>Free equity delivery</h2><br/>
                <p>All equity delivery investments (NSE, BSE),<br/>are absolutely free — ₹ 0 brokerage.</p>
                </div>
            <div className='think2'>
                <img src="https://zerodha.com/static/images/other-trades.svg" width={250}></img>
                <h2>Intraday and F&O trades</h2><br/>
                <p>Flat ₹ 20 or 0.03% (whichever is lower) per<br/> executed order on intraday trades across <br/>equity, currency, and commodity trades. Flat<br/> ₹20 on all option trades.</p>
            </div>
            <div className='think2'>
                <img src="https://zerodha.com/static/images/pricing-eq.svg" width={250}></img>
                <h2>Free direct MF</h2><br/>
                <p>All direct mutual fund investments are<br/>absolutely free — ₹ 0 commissions & DP<br/> charges.</p>
            </div>
            </div>
        <Footer/>    
    </div>
  )
}

export default Pricing