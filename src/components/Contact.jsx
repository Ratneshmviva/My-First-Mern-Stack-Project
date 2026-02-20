import React from 'react'
import { Link } from 'react-router-dom'

const Contact = () => {
    return (
        // <div className=' bg-violet-400 h-screen w-full flex items-center justify-between'>  <li> 
        <div className=' p-8 m-5 items-center flex gap-5 justify-between '>
            <span className='no-underline'> <Link to="/login" className=" text-red-600  bg-black  rounded-2xlblock py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"> 1) Login</Link>  </span>

               <span > <Link to="/signup" className=" bg-black  text-pink-700 rounded-2xlblock py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent">2) Sign-up</Link>
            
        </span>

        </div>
    )
}

export default Contact