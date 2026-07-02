import React from 'react';
import "./Footer.css"; 
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TelegramIcon from '@mui/icons-material/Telegram';

const Footer = () => {
  return (
    <div className='footer'>
      <div className='main'>
  
        <div className='brand'>
          <img src="https://zerodha.com/static/images/logo.svg" alt="Zerodha Logo" />
          <p>&copy; 2010-2026, Zerodha Broking Ltd.<br />All rights reserved.</p>

          <div className="social">
            <InstagramIcon />
            <FacebookIcon />
            <LinkedInIcon />
            <YouTubeIcon />
            <WhatsAppIcon />
            <TelegramIcon />
          </div>
          
          <div className='apps'>
            <img src="https://zerodha.com/static/images/google-play-badge-light.svg" alt="Google Play" />
            <img src="https://zerodha.com/static/images/appstore-badge-light.svg" alt="App Store" />
          </div>
        </div>

  
        <div className='col'>
          <h3>Account</h3>
          <p>Open demat account</p>
          <p>Minor demat account</p>
          <p>NRI demat account</p>
          <p>Commodity</p>
          <p>Fund Transfer</p>
          <p>Dematerialisation</p>
          <p>MTF</p>
        </div>
        

        <div className='col'>
          <h3>Support</h3>
          <p>Contact us</p>
          <p>Support portal</p>
          <p>How to file a complaint</p>
          <p>Status of your complaint</p>
          <p>Bulletin</p>
          <p>Circular</p>
          <p>Z-Connect blog</p>
          <p>Download</p>
        </div>

        <div className='col'>
          <h3>Company</h3>
          <p>About</p>
          <p>Philosophy</p>
          <p>Press & media</p>
          <p>Careers</p>
          <p>Zerodha Cares (CSR)</p>
          <p>Zerodha.tech</p>
          <p>Open source</p>
          <p>Referral program</p>
        </div>
        
        
        <div className='col'>
          <h3>Quick links</h3>
          <p>Upcoming IPOs</p>
          <p>Brokerage charges</p>
          <p>Market holidays</p>
          <p>Economic calendar</p>
          <p>Calculators</p>
          <p>Markets</p>
          <p>Sectors</p>
          <p>Gift Nifty</p>
        </div>
      </div>
      
      <div className='text'>
        <p>Zerodha Broking Ltd.: Member of NSE, BSE, MCX & MSEI – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. SEBI Registration no.: IN-DP-431-2019 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to <a href="">complaints@zerodha.com</a>, for DP related to <a href="">dp@zerodha.com.</a> Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>
        <p>Procedure to file a complaint on <a href="">SEBI SCORES</a>: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>
        <p>Smart Online Dispute Resolution | Grievances Redressal Mechanism</p>
        <p>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>
        <p>Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>
        <p>India's largest broker based on networth as per NSE. <a href="">NSE broker factsheet</a></p>
        <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers/depository participants. Receive information of your transactions directly from Exchange/Depositories on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please <a href="">create a ticket here.</a></p>
        <p>*Customers availing insurance advisory services offered by Ditto (Tacterial Consulting Private Limited | IRDAI Registered Corporate Agent (Composite) License No CA0738) will not have access to the exchange investor grievance redressal forum, SEBI SCORES/ODR, or arbitration mechanism for such products.</p>
        <p>Fixed deposit products offered on this platform are third-party products (TPP) and are not Exchange traded products. These are offered through Blostem Fintech Private Limited. Zerodha Broking Limited (SEBI Registration No.: INZ000031633) is acting solely as a distributor for these products. Any disputes arising with respect to such distribution activity will not have access to SEBI SCORES/ODR, Exchange Investor Grievance Redressal Forum, or Arbitration mechanism. Fixed deposits are regulated by the Reserve Bank of India (RBI).</p>
      </div> 
      
      <div className='links'>
        <a href="">NSE</a>
        <a href="">BSE</a>
        <a href="">MCX</a>
        <a href="">MSEI</a>
        <a href="">Terms & conditions</a>
        <a href="">Policies & procedures</a>
        <a href="">Privacy policy</a>
        <a href="">Disclosure</a>
        <a href="">For investor's attention</a>
        <a href="">Investor charter</a>
        <a href="">Sitemap</a>
      </div>
    </div>
  );
}

export default Footer;