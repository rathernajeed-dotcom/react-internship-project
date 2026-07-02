import React, { useState } from 'react';
import Navbar from "./Navbar";
import "./Support.css"; 
import Footer from "./Footer";

const Support = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="app">
      <Navbar />
      
      <div className="hero">
        <div className="top">
          <div className="head">
            <h1>Support Portal</h1>
            <button className="btn">My tickets</button>
          </div>
          
          <div className="find">
            <span className="lens">🔍</span>
            <input 
              type="text" 
              placeholder="Eg: How do I open my account, How do i activate F&O..." 
            />
          </div>
        </div>
      </div>

      <div className="core">
        
        <div className="main">
          
          <div className="box">
            <div className="row" onClick={() => toggleSection('account')}>
              <div className="grp">
                <span className="pip blue">+</span>
                <span className="txt">Account Opening</span>
              </div>
              <span className="arr">{openSection === 'account' ? '▲' : '▼'}</span>
            </div>
            
            {openSection === 'account' && (
              <div className="list">
                <ul>
                  <li><a href="#resident">Resident individual</a></li>
                  <li><a href="#minor">Minor</a></li>
                  <li><a href="#nri">Non Resident Indian (NRI)</a></li>
                  <li><a href="#company">Company, Partnership, HUF and LLP</a></li>
                  <li><a href="#glossary">Glossary</a></li>
                </ul>
              </div>
            )}
          </div>

          <div className="box">
            <div className="row" onClick={() => toggleSection('zerodha')}>
              <div className="grp">
                <span className="pip">👤</span>
                <span className="txt">Your Zerodha Account</span>
              </div>
              <span className="arr">{openSection === 'zerodha' ? '▲' : '▼'}</span>
            </div>
            
            {openSection === 'zerodha' && (
              <div className="list">
                <ul>
                  <li><a href="#profile">Your Profile</a></li>
                  <li><a href="#modification">Account modification</a></li>
                  <li><a href="#cmr">Client Master Report (CMR) and Depository Participant (DP)</a></li>
                  <li><a href="#nomination">Nomination</a></li>
                  <li><a href="#transfer">Transfer and conversion of securities</a></li>
                </ul>
              </div>
            )}
          </div>

          <div className="box">
            <div className="row" onClick={() => toggleSection('kite')}>
              <div className="grp">
                <span className="pip spin">⎋</span>
                <span className="txt">Kite</span>
              </div>
              <span className="arr">{openSection === 'kite' ? '▲' : '▼'}</span>
            </div>
            
            {openSection === 'kite' && (
              <div className="list">
                <ul>
                  <li><a href="#ipo">IPO</a></li>
                  <li><a href="#trading">Trading FAQs</a></li>
                  <li><a href="#mtf">Margin Trading Facility (MTF) and Margins</a></li>
                  <li><a href="#charts">Charts and orders</a></li>
                  <li><a href="#alerts">Alerts and Nudges</a></li>
                  <li><a href="#kite-general">General</a></li>
                </ul>
              </div>
            )}
          </div>

          <div className="box">
            <div className="row" onClick={() => toggleSection('funds')}>
              <div className="grp">
                <span className="pip">₹</span>
                <span className="txt">Funds</span>
              </div>
              <span className="arr">{openSection === 'funds' ? '▲' : '▼'}</span>
            </div>
            
            {openSection === 'funds' && (
              <div className="list">
                <ul>
                  <li><a href="#add">Add money</a></li>
                  <li><a href="#withdraw">Withdraw money</a></li>
                  <li><a href="#bank">Add bank accounts</a></li>
                  <li><a href="#emandates">eMandates</a></li>
                </ul>
              </div>
            )}
          </div>

          <div className="box">
            <div className="row" onClick={() => toggleSection('console')}>
              <div className="grp">
                <span className="pip">⎋</span>
                <span className="txt">Console</span>
              </div>
              <span className="arr">{openSection === 'console' ? '▲' : '▼'}</span>
            </div>
            
            {openSection === 'console' && (
              <div className="list">
                <ul>
                  <li><a href="#portfolio">Portfolio</a></li>
                  <li><a href="#corporate">Corporate actions</a></li>
                  <li><a href="#funds-statement">Funds statement</a></li>
                  <li><a href="#reports">Reports</a></li>
                  <li><a href="#console-profile">Profile</a></li>
                  <li><a href="#segments">Segments</a></li>
                </ul>
              </div>
            )}
          </div>

          <div className="box">
            <div className="row" onClick={() => toggleSection('coin')}>
              <div className="grp">
                <span className="pip">◑</span>
                <span className="txt">Coin</span>
              </div>
              <span className="arr">{openSection === 'coin' ? '▲' : '▼'}</span>
            </div>
            
            {openSection === 'coin' && (
              <div className="list">
                <ul>
                  <li><a href="#mutual-funds">Mutual funds</a></li>
                  <li><a href="#nps">National Pension Scheme (NPS)</a></li>
                  <li><a href="#fd">Fixed Deposit (FD)</a></li>
                  <li><a href="#features-coin">Features on Coin</a></li>
                  <li><a href="#payments">Payments and Orders</a></li>
                  <li><a href="#coin-general">General</a></li>
                </ul>
              </div>
            )}
          </div>

        </div>

        <div className="side">
          
          <div className="warn">
            <ul>
              <li><a href="#surveillance">Surveillance measure on scrips - June 2026</a></li>
              <li><a href="#leverages">Latest Intraday leverages and Square-off timings</a></li>
            </ul>
          </div>

          <div className="menu">
            <h3>Quick links</h3>
            <ol>
              <li><a href="#track-opening">1. Track account opening</a></li>
              <li><a href="#track-segment">2. Track segment activation</a></li>
              <li><a href="#margins">3. Intraday margins</a></li>
              <li><a href="#manual">4. Kite user manual</a></li>
              <li><a href="#create-ticket">5. Learn how to create a ticket</a></li>
            </ol>
          </div>

        </div>

      </div>

      <Footer />
    </div>
  );
};

export default Support;