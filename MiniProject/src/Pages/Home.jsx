import { React } from 'react'
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import Body from '../Components/Body';
export default function Home() {
  return (

    <>
      <div className="min-h-screen bg-gray-50 ">
        <Header></Header>
        <Body></Body>
        <Footer></Footer>
      </div>
    </>
  )
}
