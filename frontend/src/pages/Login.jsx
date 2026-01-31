import React , {useState}from 'react'
import { assets } from '../assets/assets'


const Login = () => {

const [state, setState] = useState('Sign Up');
const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
    
  return (
    <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400'>
        <img src={assets.logo} alt=""  className='absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer'/>
        <div className='bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm'>
            <h2 className='text-3xl font-semibold text-white text-center mb-3'>
                {state === 'Sign Up' ? 'Create Account' : 'Login'}
            </h2>
            <p className='text-center mb-6 text-sm' >
                {state === 'Sign Up' ? 'Create an account' : 'Login to your account'}
            </p>

            <form>

                {state === 'Sign Up' && (
                    <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 bg-[#333A5C] rounded-full'>
                    <img src={assets.person_icon} />
                    <input type="text" placeholder='FullName' className='bg-transparent  outline-none ' required/>
                </div>

                )}

                
                <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 bg-[#333A5C] rounded-full'>
                    <img src={assets.mail_icon} />
                    <input type="email" placeholder='Email' className='bg-transparent  outline-none ' required/>
                </div>
                <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 bg-[#333A5C] rounded-full'>
                    <img src={assets.lock_icon} />
                    <input type="password" placeholder='Password' className='bg-transparent  outline-none ' required/>
                </div>

                <p className='mb-4 text-left text-sm text-indigo-400 cursor-pointer'>Forgot Password?</p>

                <button className='w-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white py-2.5 rounded-full transition-all cursor-pointer'>
                    {state === 'Sign Up' ? 'Sign Up' : 'Login'}
                </button>
                {state === 'Sign Up' ? (
                    <p className='text-center text-gray-400 mt-4 text-xs'>
                    Already have an Account? <span onClick={() => setState('Login')} className='text-indigo-400 cursor-pointer'>Login</span>
                </p>
                ) : (
                    <p className='text-center text-gray-400 mt-4 text-xs'>
                    Don't have an Account? <span onClick={() => setState('Sign Up')} className='text-indigo-400 cursor-pointer'>Sign Up</span>
                </p>
                )}

            </form>
        </div>
        
    </div>
  )
}

export default Login