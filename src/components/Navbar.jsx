import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Navbar = () => {
  return (
    <div className='fixed py-5 px-6 flex items-center justify-between md:px-16 lg:px-36'>
<Link to="/" className='max-md:flex-1'>
<img src={assets.logo} className='h-auto w-36'/>

</Link>

    </div>
  )
}

export default Navbar