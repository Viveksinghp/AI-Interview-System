import React from 'react'
import { BsRobot, BsLinkedin, BsEnvelopeAt } from 'react-icons/bs'

function Footer() {
  return (
    <footer className='w-full bg-white border-t border-gray-200 py-6 px-6 lg:px-16'>
        <div className='max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6'>
            
            {/* Left: Brand Logo & Short Desc */}
            <div className='flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left'>
                <div className='flex items-center gap-2'>
                    <div className='bg-black text-white p-2 rounded-lg flex items-center justify-center'>
                        <BsRobot size={15}/>
                    </div>
                    <span className='font-bold text-lg text-gray-800 tracking-tight'>InterviewIQ.AI</span>
                </div>
                <span className='hidden sm:inline text-gray-300 text-lg'>|</span>
                <p className='text-gray-400 text-xs max-w-sm'>
                    AI-powered mock interview architect.
                </p>
            </div>

            {/* Center: Connect Details */}
            <div className='flex items-center gap-5 text-gray-500 text-xs font-medium'>
                <a 
                  href="mailto:viveksingh2k04@gmail.com" 
                  className='flex items-center gap-1.5 hover:text-emerald-600 transition duration-200'
                >
                    <BsEnvelopeAt size={14} /> 
                    <span className='hidden xs:inline'>viveksingh2k04@gmail.com</span>
                </a>
                <span className='text-gray-200'>|</span>
                <a 
                  href="https://www.linkedin.com/in/vivek-singh-3279b0298" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className='flex items-center gap-1.5 hover:text-blue-600 transition duration-200'
                >
                    <BsLinkedin size={14} /> 
                    <span>LinkedIn Profile</span>
                </a>
            </div>

            {/* Right: Copyright & Dev Signature */}
            <div className='flex flex-col sm:flex-row items-center gap-3 text-center sm:text-right text-xs font-medium'>
                <p className='text-gray-400 order-2 sm:order-1'>© 2026 All rights reserved.</p>
                
                {/* Developer Signature Badge */}
                <div className='flex items-center gap-1.5 bg-gray-50 border border-gray-100 px-3 py-1 rounded-full order-1 sm:order-2 h-7'>
                    <span className='w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse'></span>
                    <span className='text-gray-400 text-[11px]'>Engineered by</span>
                    <span className='font-bold text-emerald-600 text-[11px]'>
                        Vivek Singh
                    </span>
                </div>
            </div>

        </div>
    </footer>
  )
}

export default Footer