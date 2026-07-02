import React from 'react'
import './Hero2.css'

const Abc = () => {
  return (
    <>
    <div className="box1">

        <div className="twc">
            <h2>Trust with confidence</h2>
            <h3>Customer First Always</h3>
            <p>That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity investments, making us India’s largest broker; contributing to 15% of daily retail exchange volumes in India.</p>
            <h3>No spam or gimmicks</h3>
            <p>No gimmicks, spam, "gamification", or annoying push notifications. High quality apps that you use at your pace, the way you like. <a> Our philosophies.</a></p>
            <h3>The Zerodha universe</h3>
            <p>Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer you tailored services specific to your needs.</p>
            <h3>Do better with money</h3>
            <p>With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but actively help you do better with your money.</p>
        </div>
        <div className="photo">
            <img src="https://zerodha.com/static/images/ecosystem.png" alt="" /><br />
            <a>Explore our products &rarr;</a>
            <a> Try kite demo &rarr;</a>
        </div>
    </div>
    

    <div class="kite-connect">

      <div class="logo">
      <img src="https://zerodha.com/static/images/kc-logo-landing.svg" alt="" />
      
      </div>

              <div class="content">
                <p>
                   Need more? Build your own trading and investing experience with
                       Kite Connect, simple HTTP APIs to place orders, stream market data,
                       manage your account, and more.
                       <a href="#">Explore →</a>
                </p>
             </div>

    <div class="right-img">
      <img src="https://zerodha.com/static/images/kc-banner-image.svg" alt="" />
        
    </div>

</div>


<section class="pricing">

  <div class="left">
    <h1>Unbeatable pricing</h1>

    <p>
      We pioneered the concept of discount broking and price <br />
      transparency in India. Flat fees and no hidden charges.
    </p>

    <a href="#">See pricing →</a>
  </div>

  <div class="right">

    <div class="box">
      <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
      <p>Free account opening</p>
    </div>

    <div class="box">
      <img src="https://zerodha.com/static/images/pricing-eq.svg" alt="" />
      <p>Free equity delivery <br />and direct mutual funds</p>
    </div>

    <div class="box">
      <img src="https://zerodha.com/static/images/other-trades.svg" alt="" />
      <p>Intraday and F&O</p>
    </div>

  </div>

</section>

<div className='varsity'>
  <div className='LEFT'>
    <img src="https://zerodha.com/static/images/index-education.svg" alt="" />
  </div>
  <div className='RIGHT'>
    <h2>Free and open market education</h2>
 <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>

<a href="#">Varsity→ </a>
<p>
TradingQ&A, the most active trading and investment community in India for all your market related queries.
</p>
<a href="#">TradingQ&A </a>
  </div>
</div>

<div className='account'>
  <h1>Open a Zerodha account </h1>
<p>Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades. </p>
<button>Sign up for free</button>
</div>
    </>
  )
}

export default Abc