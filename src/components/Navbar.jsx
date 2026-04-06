import { Link } from "react-router-dom"
import {useSelector,useDispatch } from 'react-redux'
import { signOut } from 'firebase/auth'
import {clearUser } from '../store/authSlice'
import { auth} from "../firebase/firebase"

export const Navbar = () => {
  const dispatch = useDispatch();
  const authUser = useSelector(state => state.auth.user);
  
   const handleLogout = async () => {
    try {
      await signOut(auth)
      dispatch(clearUser())
    } catch (error) {
      console.log(error.message)
    }
  }
  return (
    <div className="flex justify-between items-center h-[10%] w-full border border-black shadow-lg bg-black">
      <img src="./download.png" height={50} width={50}/>
      <ul className="flex gap-10 list-none mx-10">
        {authUser && <li><Link to="/">Home Page</Link></li>}
        {!authUser && <li><Link to="/signup">Signup</Link></li>}
        {!authUser && <li><Link to="/login">Login</Link></li>}
        {authUser && (
          <>
            <li>Welcome, {authUser.fullName}</li>
            <li><button onClick={()=>handleLogout()}>Logout</button></li>
          </>
        )}
      </ul>
    </div>
  )
}