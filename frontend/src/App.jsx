import { useState } from 'react'
import {Route, Routes} from 'react-router-dom'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Login from './Page/Login';
import Register from './Page/Register';
import './index.css'; // atau './App.css'
import './App.css'
import Home from './Page/Home';
import Topup from './Page/Topup';
import Withdraw from './Page/Withdraw';
import Cart from './Page/Cart';

function App() {

  return (
    <>
     <Routes>
      <Route path={'/login'} element={<Login></Login>}/>
      <Route path={'/register'} element={<Register></Register>}/>
      <Route path={'/home'} element={<Home></Home>}/>
      <Route path={'/topup'} element={<Topup></Topup>}/>
      <Route path={'/withdraw'} element={<Withdraw></Withdraw>}/>
      <Route path={'/cart'} element={<Cart></Cart>}/>
     </Routes>
    </>
  )
}

export default App
