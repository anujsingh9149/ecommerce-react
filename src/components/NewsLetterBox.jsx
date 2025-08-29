/* eslint-disable no-unused-vars */
import React from 'react'

const NewsLetterBox = () => {

    const onsumitHandler =(event)=>{
        event.preventDefault()
    }
  return (
    <div className='text-center '>
    <p className='text-2xl font-medium text-gray-800'>Subscribe now and get 20% OFF</p>
    <p className='mt-3 text-gray-400 '> Lorem ipsum ia simple and ummy txt giver to all the indeusrty.</p>
    <form onSubmit={onsumitHandler} className='flex items-center w-full gap-3 pl-3 mx-auto my-6 border sm:w-1/2'>
        <input type='email' className='w-full outline-none sm:flex-1' placeholder='enter your email'/>
        <button type='submit' className='px-10 py-4 text-xs text-white bg-black'>SUBSCRIBE</button>
    </form>
   
    </div>
  )
}

export default NewsLetterBox