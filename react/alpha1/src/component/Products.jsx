import React from 'react'
import Navbar from "../component/Navbar"
import "./Products.css" 
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import Footer from "../component/Footer"

const Product = () => {
  return (
    <div>
        <Navbar/>
    <div className='ever'>
        <h2>Zerodha Products</h2>
        <p>Sleek, modern, and intuitive trading platforms</p>
        <p>Check out our investment offerings →</p>
    </div>

    <div className='out'>
      <div className='out1'>
        <img src="https://zerodha.com/static/images/products-kite.png" width={545}></img>
      </div>
      <div className='out2'>
        <div className='out4'>
        <h2>Kite</h2>
        <p>Our ultra-fast flagship trading platform with<br/> streaming market data, advanced charts, an<br/> elegant UI, and more. Enjoy the Kite <br/>experience seamlessly on your Android and<br></br> iOS devices.</p>
        <p><a href="">Try Demo <ArrowRightAltIcon/></a>&nbsp;&nbsp;&nbsp;<a href="">Learn More</a><ArrowRightAltIcon/></p>
      </div>
      <div className='out3'>
        <img src="https://zerodha.com/static/images/google-play-badge.svg" width={160}></img>
        <img src="https://zerodha.com/static/images/appstore-badge.svg" width={145}></img>
      </div>
      </div>
    </div>
    
    <div className='week'>
      <div className='week2'>
        <h2>Console</h2>
        <p>The central dashboard for your Zerodha <br/> account. Gain insights into your trades and<br/>investments with in-depth reports and<br/> visualisations.</p>
        <p> <a href="">Learn more</a></p>
      </div>
        <div className='week3'>
          <img src="https://zerodha.com/static/images/products-console.png"></img>
        </div>
    </div>

    <div className='min'>
      <div className='min1'>
        <img src ="https://zerodha.com/static/images/products-coin.png"></img>
      </div>

      <div className='min2'>
        <div className='min3'>
          <h2>Coin</h2><br/>
          <p>Buy direct mutual funds online, commission- <br/>free, delivered directly to your Demat<br/> account. Enjoy the investment experience<br/> on your Android and iOS devices.</p>

          <p> <a href=""> Coin</a></p><br/>
          </div>
        <div className='min4'>
          <img src="https://zerodha.com/static/images/google-play-badge.svg" width={160}></img>
          <img src="https://zerodha.com/static/images/appstore-badge.svg" width={145}></img>
        </div>
      </div>
      </div>
      
      <div className='bow'>
        <div className='bow1'>
          <h2>Kite Connect API</h2><br/>
          <p>Build powerful trading platforms and <br/>experiences with our super simple <br/>HTTP/JSON APIs. If you are a startup, build<br/> your investment app and showcase it to our <br/>clientbase.</p>

          <p><a href ="">Kite Connect</a></p>
        </div>
        <div className='bow2'>
          <img src="https://zerodha.com/static/images/kite-trade/landing.svg" width={550}></img>
        </div>
      </div>

      <div className='moon'>
        <div className='moon1'>
        <img src="https://zerodha.com/static/images/varsity-products.svg" width={330}></img>
      </div>
      <div className='moon2'>
        <div className='moon3'>
          <h2>Varsity mobiles</h2>
          <p>An easy to grasp, collection of stock market <br/>lessons with in-depth coverage and<br/> illustrations. Content is broken down into<br/> bite-size cards to help you learn on the go.</p>
        </div>
        <div className='moon4'>
        <img src="https://zerodha.com/static/images/google-play-badge.svg" width={160}></img>
        <img src="https://zerodha.com/static/images/appstore-badge.svg" width={145}></img>
      </div>
      </div>
      </div>
      <div className='into'>
        <p>Want to know more about our technology stack? Check out the <a href="">Zerodha.tech</a> blog.</p>
      </div>

      <div className='into1'>
        <div className='into2'>
          <h2>The Zerodha Universe</h2><br/>
          <p>Extend your trading and investment experience even further with our partner platforms</p>
        </div>
        <div className='into3'>
          <div className='into4'>
            <img src="https://zerodha.com/static/images/partners/zerodhafundhouse.png" width={150}></img><br/><br/>
            <p>Our asset management venture<br/>that is creating simple and transparent index <br/>funds to help you save for your goals.</p>
          </div>
          <div className='into4'>
            <img src="https://zerodha.com/static/images/products/sensibull-logo.svg" width={250}></img><br/><br/>
            <p>Options trading platforms that let lets you <br/> create strategies,FII/DII, and more.</p>
          </div>
          <div className='into4'>
            <img src="https://zerodha.com/static/images/partners/tijori.svg" width={150}></img><br/>
            <p>Investment research platforms<br/> that offers detailed insights on stocks,<br/>sectors,supply chains, and more.</p>
          </div>
        </div>
        <div className='into3'>
          <div className='into4'>
            <img src="https://zerodha.com/static/images/products/streak-logo.png" width={150}></img><br/>
            <p>Systematic trading platform<br/>that allow you to create and backest<br/> strategies without coding</p>
          </div>
          <div className='into4'>
            <img src="https://zerodha.com/static/images/products/smallcase-logo.png" width={200}></img><br/>
            <p>Thematic investing platform <br/>that helps you invest in diversified<br/>basket of stocks on ETFs.</p>
          </div>
          <div className='into4'>
            <img src="https://zerodha.com/static/images/products/ditto-logo.png" width={130}></img><br/>
            <p>Personalized advice on life<br/> and health insurance. No spam<br/> and no mis-selling.</p>
          </div>
        </div>

      </div>
      <Footer/>
    </div>
  )
}

export default Product