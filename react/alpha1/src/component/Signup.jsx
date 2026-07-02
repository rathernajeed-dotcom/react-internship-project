import React from 'react';
import Navbar from "./Navbar";
import "./Signup.css"; 
import Footer from "./Footer";

const Signup = () => {
  return (
    <div className="signup-page-wrapper">
      <Navbar />
      
      <div className='make'>
        <h2>Open a free demat and trading account online</h2>
        <p>Start investing brokerage free and join a community of 1.6+ crore investors and traders</p>
      </div>

      <div className='make1'>
        <div className='signup-hero-img-container'>
          <img src="https://zerodha.com/static/images/account_open.svg" alt="Zerodha Platform Preview" />
        </div>
        
        <div className='make2'>
          <h2>Signup now</h2>
          <p className="subtitle">Or track your existing application</p>
          
          <div className='make3'>
            <div className='input-group-container'>
              <div className='box-prefix'>
                <span className="flag">🇮🇳</span>
                <span>+91</span>
              </div>
              <input type="number" placeholder='Enter your mobile number' />
            </div>
            
            <button className="otp-btn">Get OTP</button>
            
            <div className='make5'>
              <p>By proceeding, you agree to the Zerodha <a href="#terms">terms</a> & <a href="#privacy">privacy policy</a></p>
            </div>
            
            <div className='make6'>
              <p>Looking to open NRI account? <a href="#nri">Click here</a></p>
            </div>
          </div>
        </div>
      </div>

      <div className='aurora'>
        <h2>Investment options with Zerodha demat account</h2>
      </div>

      <div className='was'>
        <div className='was1'>
          <img src="https://zerodha.com/static/images/stocks-acop.svg" alt="Stocks" />
          <div className='was2'>
            <h2><b>Stocks</b></h2>
            <p>Invest in all exchange-listed securities</p>
          </div>
        </div>
        <div className='was1'>
          <img src="https://zerodha.com/static/images/mf-acop.svg" alt="Mutual Funds" />
          <div className='was2'>
            <h2><b>Mutual Funds</b></h2>
            <p>Invest in commission-free direct mutual funds</p>
          </div>
        </div>
      </div>

      <div className='was'>
        <div className='was1'>
          <img src="https://zerodha.com/static/images/ipo-acop.svg" alt="IPO" />
          <div className='was2'>
            <h2><b>IPO</b></h2>
            <p>Apply to the best IPOs instantly via UPI</p>
          </div>
        </div>
        <div className='was1'>
          <img src="https://zerodha.com/static/images/fo-acop.svg" alt="F&O" />
          <div className='was2'>
            <h2><b>Future & Options</b></h2>
            <p>Hedge and mitigate market risk through F&O trading</p>
          </div>
        </div>
      </div>

      <div className='btn-center'>
        <button className='Explore-Investment'>Explore Investment</button>
      </div>

      <div className='ini'>
        <h2>Steps to open a demat account with Zerodha</h2>
      </div>

      <div className='mini'>
        <div className='mini2'>
          <img src="https://zerodha.com/static/images/steps-acop.svg" alt="Steps Overview" width={430} />
        </div>
        <div className='minee'>
          <div className='more'>
            <div className='circle'>01</div>
            <h2>Enter the requested details</h2>
          </div>
          <div className='more'>
            <div className='circle'>02</div>
            <h2>Complete e-sign & verification</h2>
          </div> 
          <div className='more'>
            <div className='circle'>03</div>
            <h2>Start investing!</h2>
          </div>
        </div>
      </div>

      <div className='just'>
        <div className='like'>
          <img src="https://zerodha.com/static/images/acop-benefits.svg" alt="Benefits" width={350} />
          <h2>Benefits of opening a Zerodha demat account</h2>
        </div>
        
        <div className='the'>
          <h2>Unbeatable pricing</h2>
          <p>Zero charges for equity & mutual fund investments. Flat ₹20 fees for intraday and F&O trades.</p>
          <h2>Best investing experience</h2>
          <p>Simple and intuitive trading platform with an easy-to-understand user interface.</p>
          <h2>No spam or gimmicks</h2>
          <p>Committed to transparency — no gimmicks, spam, "gamification", or intrusive push notifications.</p>
          <h2>The Zerodha universe</h2>
          <p>More than just an app — gain free access to the entire ecosystem of our partner products.</p> 
        </div>
      </div>

      <div className='day'>
        <div>
          <h2>Explore different account types</h2>
        </div> 
        <div className='met'>
          <div className='met2'>
            <h3>Individual Account</h3>
            <p>Invest in equity, mutual funds and derivatives</p>
          </div>
          <div className='met2'>
            <h3>HUF Account</h3>
            <p>Make tax-efficient investment for your family</p>
          </div>
          <span className='met2'>
            <h3>NRI Account</h3>
            <p>Invest in equity, mutual funds, debentures and more</p>
          </span>
        </div>

        <div className='met3'>
          <div className='met4'>
            <h3>Minor Account</h3>
            <p>Teach your little ones about money & invest for their future with them</p>
          </div>
          <div className='met4'>
            <h3>Corporate/LLP/Partnership</h3>
            <p>Manage your business surplus and investment easily</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Signup;