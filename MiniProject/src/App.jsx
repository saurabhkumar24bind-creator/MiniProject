import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from './Pages/Home';
import PropertyDetails from './Pages/PropertyDetails';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Admin from './Pages/Admin';
import Login from './Pages/Login';
import { PropertyProvider } from './utils/PropertyContext';
export default function App() {
  return (
    <>
      <PropertyProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/login' element={<Login></Login>}></Route>
            <Route path='/' element={<Home></Home>}></Route>
            <Route path=''></Route>
            <Route path='/property/:id' element={<>
              <Header></Header>
              <PropertyDetails>
                <Route path='/' element={<Home></Home>}></Route>
              </PropertyDetails>
              <Footer></Footer>
            </>
            }>
            </Route>
            <Route path="/admin" element={
              <>
                <Admin />
              </>
            } />
          </Routes>
        </BrowserRouter>
      </PropertyProvider>
    </>
  )
}
