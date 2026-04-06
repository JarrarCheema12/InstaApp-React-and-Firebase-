import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useNavigate } from "react-router-dom"
import toast from 'react-hot-toast';
import { loginUser } from '../../store/authSlice';
import { useDispatch } from 'react-redux';


const Login = () => {
  const dispatch = useDispatch()
  const [user, setUser] = useState({
    userName: "",
    password: "",
  })
  const navigate = useNavigate()
  const submitHandler = async (e) => {

    e.preventDefault()
    if (!user.userName || !user.password) {
      alert("All fields required")
      return
    }
    const resultAction = await dispatch(loginUser(user))
    
    
    
    if(loginUser.fulfilled.match(resultAction)){
  
      
      toast.success(`Login successful! Welcome ${user.userName}`)
         setUser({userName: "",password: ""})
    }
    else{
      toast.error(resultAction.payload)
    }
           
  }

  return (
  <div className='w-full min-h-screen bg-[#0a0a0a] flex items-center justify-center'>
    <div className='w-full max-w-xl bg-[#111] border border-[#1f1f1f] rounded-2xl p-16 flex flex-col gap-8'>

      <h1 className='text-white text-4xl font-bold tracking-tight text-center'>Login</h1>

      <form onSubmit={submitHandler} className='flex flex-col gap-7'>
        <div className='flex flex-col gap-3'>
          <label className='text-[#555] text-sm font-semibold uppercase tracking-widest'>Username</label>
          <input
            className='bg-[#0a0a0a] border border-[#222] rounded-xl px-5 py-4 text-white text-lg outline-none placeholder:text-[#333] focus:border-[#444] transition-colors'
            placeholder='enter username'
            type="text"
            name='username'
            value={user.userName}
            onChange={(e) => setUser({ ...user, userName: e.target.value })}
          />
        </div>

        <div className='flex flex-col gap-3'>
          <label className='text-[#555] text-sm font-semibold uppercase tracking-widest'>Password</label>
          <input
            className='bg-[#0a0a0a] border border-[#222] rounded-xl px-5 py-4 text-white text-lg outline-none placeholder:text-[#333] focus:border-[#444] transition-colors'
            placeholder='enter password'
            type="password"
            name='password'
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />
        </div>

        <button
          type='submit'
          className='mt-2 w-full bg-white text-black text-base font-bold py-4 rounded-xl hover:opacity-85 active:opacity-70 transition-opacity'
        >
          LOGIN
        </button>
      </form>

      <p className='text-center text-sm text-[#444]'>
        <Link to="/signup" className='text-[#777] border-b border-[#333] pb-px hover:text-white hover:border-[#666] transition-colors'>
          Don't have an account? Click Here
        </Link>
      </p>

    </div>
  </div>
)
}

export default Login
