import React from 'react';
import All from './component/All';
import Signup from './component/Signup';
import About from './component/About';
import Support from './component/Support';
import Products from './component/Products';
import Pricing from './component/Pricing';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<All />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/about' element={<About />} />
        <Route path='/support' element={<Support />} />
        <Route path='/products' element={<Products />} />
        <Route path='/pricing' element={<Pricing />} />



        </Routes>
    </Router>

  );
}

export default App;