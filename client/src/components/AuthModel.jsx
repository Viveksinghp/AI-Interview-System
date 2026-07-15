import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { FaTimes } from "react-icons/fa";
import Auth from "../pages/Auth";

function AuthModel({ onClose }) {
    const { userData } = useSelector((state) => state.user)
        
    useEffect(() => {
        if (userData) {
            onClose()
        }
    }, [userData, onClose])

    return (
        <div className='fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4'>
            <div className='relative w-full max-w-md bg-transparent'> 
                <button 
                    onClick={onClose}
                    className='absolute top-7 right-7 text-gray-400 hover:text-black text-xl z-50 p-1.5 bg-gray-100 rounded-full transition-colors cursor-pointer'
                >
                    <FaTimes size={14} />
                </button>
                <Auth isModel={true} />
            </div>
        </div>
    )
}

export default AuthModel;