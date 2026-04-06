import './App.css'
import {RouterProvider} from "react-router-dom"
import { onAuthStateChanged } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { auth, db } from "./firebase/firebase"
import { doc, getDoc } from "firebase/firestore"
import { Toaster } from 'react-hot-toast';
import { useDispatch,useSelector } from 'react-redux'
import { setUser,clearUser } from './store/authSlice'
import { Router } from './routes/router'

function App() {

  const dispatch = useDispatch()
  const isLoading = useSelector((state)=>state.auth.loading)

  useEffect(()=>{
  const unsubscribe = onAuthStateChanged(auth, async (user)=>{
    if(user){
      const docRef =  doc(db,"users",user.uid)
      
      const docSnap = await getDoc(docRef)
      
      if(docSnap.exists()) {
        const userData = docSnap.data();
        dispatch(setUser({
          uid: user.uid,      
        ...userData,
        createdAt: userData.createdAt
  }))
      } else {
        dispatch(clearUser())
      }
    } else {
        dispatch(clearUser())
    }
    //setIsLoading(false)
  })

  return ()=>unsubscribe()

},[dispatch])

 
  if(isLoading) return <h1 className='text-white'>Loading...</h1>

  return (
    
      <div className='w-full h-full'>
        <Toaster position="top-right" reverseOrder={false} />
        <RouterProvider router={Router}/>
      </div>
    
  )
}






export default App
