import React from 'react'
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsLetterBox from "../components/NewsLetterBox";




const Contact = () => {
  return (
    <div>
    <div className='pt-10 text-2xl text-center border-t'>
<Title text1={"CONTACT"}text2={"US"}/>
</div>
    
    <div className='flex flex-col justify-center gap-10 my-10 md:flex-row mb-28'>
<img src={assets.contact_img} className=' w-full md:max-w-[480px]'/>
<div className='flex flex-col items-start justify-center gap-6'>
    <p className='font-semibold text-gray-600 texl'>Our Store</p>
    <p className='text-gray-500 '>5707  <br/> Plot no 19, Rajasthan, india</p>
    <p className='text-gray-500 '>Tel : 12123 4121 12 <br/> Email : ayush@gmail.com</p>
    <p className='text-xl font-semibold text-gray-600 '>Careers at Forever</p>
    <p className='text-gray-500 '>Learn more about out team and Job openings</p>
    <button className='px-8 py-4 text-sm transition-all duration-500 bg-black border hover:bg-black hover:text-white'>Explore Jobs</button>
</div>
    </div>
    <NewsLetterBox/>
    </div>
  )
}

export default Contact