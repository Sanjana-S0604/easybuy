import React from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Components/LandingPage'
import Header from './Components/Header'
import './assets/styles/mystyle.css'
import ViewMore from './Components/ViewMore'
import Cartitems from './Components/Cartitems'

const App = () => {
  return (
    <>
    <Header/>
    <Routes>
      <Route element={<LandingPage/>} path='/'/>
      <Route element={<h1>Page not found</h1>} path='/*'/>
      <Route element={<ViewMore/>} path='/viewmore/:id'/>
      <Route element={<Cartitems/>}path='/cart-items'/>

    

    </Routes>
    </>

  )
}

export default App