import React from 'react'
import Navbar from './components/Navbar'
import { Route, Routes , useLocation} from 'react-router-dom'
import Home from './pages/Home'
import Movie from './pages/Movie'
import MovieDetails from './pages/MovieDetails'
import SeatLayout from './pages/SeatLayout'
import MyBookings from './pages/MyBookings'
import favorite from './pages/favorite'
import Footer from './components/Footer'
import{Toaster} from "react-hot-toast"


const App = () => {
   const isAdminRoute = useLocation().pathname.startsWith("/admin")
  return (
    <>
   <Toaster/>
    {!isAdminRoute&& <Navbar/>}
   
    <Routes>
      <Route path='/' element={Home}/>
      <Route path='/Movie' element={Movie}/>
      <Route path='/Movie/:id' element={MovieDetails}/>
      <Route path='/Movie/:id/:date' element={SeatLayout}/>
      <Route path='/My-Bookings' element={MyBookings}/>
      <Route path='/favrouite' element={favorite}/>
    </Routes>
    {!isAdminRoute&& <Footer/>}
    </>
  )
}

export default App