import React from 'react'
import {assets} from '../assets/assets.js'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Navbar = () => {

    const navigate = useNavigate();
    const {userData, backendUrl, setIsLoggedIn, setUserData} = useContext(AppContext);


    const sendVerificationOtp = async () => {
      try {
        axios.defaults.withCredentials = true;
        const {data} = await axios.post(`${backendUrl}/api/auth/send-verify-otp`);
      
        if(data.success){
          navigate('/email-verify');
          toast.success(data.message);
        }
        else{
          toast.error(data.message);
        }
        
      } catch (error) {
        toast.error(error.message);
      }
    }

    const logoutHandler = async () => {
      try {
        axios.defaults.withCredentials = true;
        const {data} = await axios.post(`${backendUrl}/api/auth/logout`);
        
        data.success && setIsLoggedIn(false);
        data.success && setUserData(null);
        navigate('/');
      } catch (error) {
        toast.error(error.message);
      }
    }
  return (
    <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0'>
        <img 
        src={assets.logo} 
        className='w-28 sm:w-32'
        alt="logo" />

        {userData ? (
          <div className='w-8 h-8 flex justify-center items-center rounded-full bg-black text-white relative group cursor-pointer'>
            {userData.name[0].toUpperCase()}
            <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-10  shadow-lg'>
              <ul className='list-none m-0 p-2 bg-gray-100 text-sm '>
                {!userData.isAccountVerified && (
                  <li 
                  onClick={sendVerificationOtp}
                  className='px-2 py-1 hover:bg-gray-200 cursor-pointer'>Verify email</li>
                )}
                
                <li 
                onClick={logoutHandler}
                className='px-2 py-1 hover:bg-gray-200 cursor-pointer pr-10'>Logout</li>
              </ul>
            </div>
          </div>
        ): (
          <button  
        onClick={() => navigate('/login')}
        className='flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-gray-100 transition-all duration-200 cursor-pointer'>
            Login <img src={assets.arrow_icon} alt="arrow icon" />
        </button>
        ) }

        
    </div>
  )
}

export default Navbar