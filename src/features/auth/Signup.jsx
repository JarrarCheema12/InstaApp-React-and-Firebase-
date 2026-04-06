import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast';
import { useDispatch,useSelector } from 'react-redux'
import { signUpUser } from '../../store/authSlice'

const Signup = () => {
  const dispatch = useDispatch()
  const {loading,error} = useSelector((state)=>state.auth)
  const [user, setUser] = useState({
    fullName: "",
    userName: "",
    password: ""
  })

  const submitHandler = async (e) => {
    e.preventDefault()

    if (!user.userName || !user.password || !user.fullName) {
      alert("All fields required")
      return
    }

    const resultAction = await dispatch(signUpUser(user))

   if (signUpUser.fulfilled.match(resultAction)) {
    toast.success(`Signup successful! Welcome ${user.fullName}`);
    setUser({ fullName: "", userName: "", password: "" });
  } else {
    toast.error(resultAction.payload || "SignUp Failed");
  }
      setUser({fullName: "",userName: "",password: ""})   
  }

  return (
  <div className='w-full min-h-screen bg-[#0a0a0a] flex items-center justify-center'>
    <div className='w-full max-w-xl bg-[#111] border border-[#1f1f1f] rounded-2xl p-16 flex flex-col gap-8'>

      <h1 className='text-white text-4xl font-bold tracking-tight text-center'>Sign Up</h1>

      <form onSubmit={submitHandler} className='flex flex-col gap-7'>
        <div className='flex flex-col gap-3'>
          <label className='text-[#555] text-sm font-semibold uppercase tracking-widest'>Full Name</label>
          <input
            className='bg-[#0a0a0a] border border-[#222] rounded-xl px-5 py-4 text-white text-lg outline-none placeholder:text-[#333] focus:border-[#444] transition-colors'
            placeholder='enter full name'
            type="text"
            name='username'
            value={user.fullName}
            onChange={(e) => setUser({ ...user, fullName: e.target.value })}
          />
        </div>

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
          disabled={loading}
          type='submit'
          className='mt-2 w-full bg-white text-black text-base font-bold py-4 rounded-xl hover:opacity-85 active:opacity-70 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed'
        >
          {loading ? "Signing Up..." : "SIGN UP"}
        </button>
      </form>

      <p className='text-center text-sm text-[#444]'>
        <Link to="/login" className='text-[#777] border-b border-[#333] pb-px hover:text-white hover:border-[#666] transition-colors'>
          Already have an account? Click Here
        </Link>
      </p>

    </div>
  </div>
)
}

export default Signup
