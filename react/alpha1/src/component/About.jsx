import React from 'react'
import Navbar from '../component/Navbar'
import "./About.css"
import Footer from '../component/Footer'



const About = () => {
  return (
    <div>
    <Navbar/>
    <div className='be'>
      <h2>We pioneered the discount broking model in India.<br></br>
          Now, we are breaking ground with our technology.</h2>
    </div>
    <div className='happy'>
      <p>We kick-started operations on the 15th of August, 2010<br/> 
         with the goal of breaking all barriers that traders and<br/>investors face in India in terms of cost, support,<br/>
         and technology. We named the company Zerodha, a <br/>
         combination of Zero and "Rodha", the Sanskrit word for 
         <br></br> barrier.<br></br><br/>
        Today, our disruptive pricing models and in-house,<br/>technology have made us the biggest stock broker in
        <br/> India.<br/><br/>

        Over 1.6+ crore clients place billions of orders every<br/> year through our powerful ecosystem of investment<br></br> platforms, contributing over 15% of all Indian retail <br/>
        trading volumes.</p> 

        <p> In addition, we run a number of popular open online<br/>
        educational and community initiatives to empower retail<br></br> traders and investors.<br/><br/>

        <a href="">Rainmatter</a>, our fintech fund and incubator, has invested <br/> in several fintech startups with the goal of growing the<br/>
        Indian capital markets.<br/><br/>

        And yet, we are always up to something new every day.<br/>
         Catch up on the latest updates on our <a href="">blog</a> or see<br/> what the media is <a href="">saying about us</a> or learn more about our<br/>
         business and product <a href="">philosophies</a>.</p>
    </div>


    <div className='people'>
      <h1>People</h1>
    </div>
    <div className='keep'>
    
    <div className='smile'>
        <img src="https://zerodha.com/static/images/nithin-kamath.jpg"></img>
        <p><b>Nitin Kamath</b><br/></p>
        <p>Founder, CEO</p>
    </div>
    
    <div className='line'>
        <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the<br/> hurdles he faced during his decade long stint as a trader. Today,<br/> Zerodha has changed the landscape of the Indian broking industry.<br/><br/>

        He is a member of the SEBI Secondary Market Advisory Committee <br/>(SMAC) and the Market Data Advisory Committee (MDAC).<br></br><br/>

        Playing basketball is his zen.<br/><br/>

        Connect on <a href="">Homepage</a> /<a href="">TradingQnA</a>/ <a href="">Twitter</a> </p>
    </div>
    </div>
    <div className='built'>
    <div className='collage'>
      <div className='bio'>
        <img src="https://zerodha.com/static/images/Nikhil.jpg"></img>
        <p><b>Nikhil Kamanth</b></p>
        <p>Co-founder & CFO</p>
      </div>
    <div className='bio'>
       <img src="https://zerodha.com/static/images/Kailash.jpg"></img>
       <p><b>Dr. Kailash Nadh</b></p>
       <p>CTO</p>
    </div>  
    <div className='bio'>
      <img src="https://zerodha.com/static/images/Venu.jpg"></img>
      <p><b>Venu Madhav</b></p>
      <p>COO</p>
    </div>
    </div>


    <div className='collage'>
      <div className='bio'>
        <img src="https://zerodha.com/static/images/Seema.jpg"></img>
        <p><b>Seema Patil</b></p>
        <p>Director</p>
      </div>
    <div className='bio'>
       <img src="https://zerodha.com/static/images/karthik.jpg" width={450}></img>
       <p><b>Karthik Rangappa</b></p>
       <p>Chief of Education</p>
    </div>  
    <div className='bio'>
      <img src="https://zerodha.com/static/images/Austin.jpg"></img>
      <p><b>Austin Prakesh</b></p>
      <p>Director Strategy</p>
    </div>
    </div>

    </div>

    <Footer/>

    </div>

  )
}

export default About