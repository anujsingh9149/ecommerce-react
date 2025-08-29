/* eslint-disable no-unused-vars */
import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 mt-40 text-sm'>
            <div className=''>
                <img src={assets.logo} className='w-32 mb-5'/>
                <p className='w-full text-gray-600 md:w-2/3'>There is no one who loves pain itself, who seeks after it and wants to
                have it, simply because it is pain...</p>
            </div>
            <div>
                <p className='mb-5 text-xl font-medium'>COMPANY</p>
                <ul className='flex flex-col gap-1 to-gray-600'>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>
            <div>
                <p className='mb-5 text-xl font-medium'>GET IN TOUCH</p>
                <ul className='flex flex-col gap-1 to-gray-600'>
                    <li>+888 882 2919</li>
                    <li>Ayush@gmail.com</li>
                </ul>
            </div>
        </div>

        <div>
            <hr/>
            <p className='py-5 text-sm text-center'>Copyright 2024@ forever.com -All Right Reserved</p>
        </div>
    </div>
  )
}

export default Footer