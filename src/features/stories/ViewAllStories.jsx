import React from 'react'
import Story from './Story'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { useEffect, useState } from "react"
import { fetchAllStories } from "../../store/storySlice"

const ViewAllStories = () => {
  const dispatch = useDispatch();

  const authUser = useSelector(state => state.auth.user);
  const stories = useSelector(state => state.stories.allStories);
  console.log(stories.length);
  
  const loading = useSelector(state => state.stories.loading);
  useEffect(() => {
    dispatch(fetchAllStories());
  }, [dispatch]);
  return loading ? <h1>Loading...</h1> : (
    
    <div className='w-full h-full bg-black flex flex-col'>
      <div className='h-[10%] w-[65%]  flex items-center justify-center gap-10'>
        <Link className="border-2 text-white" to="/createStory"><h1 className='mt-10 font-bold text-3xl'>Create Story</h1></Link>
        <Link className="border-2 text-white" to="/myStories"><h1 className='mt-10 font-bold text-3xl'>My Stories</h1></Link>
      </div>
      <div className="w-full h-full grid grid-cols-4 gap-5 font-[10px] px-10 py-5">
            {stories.length === 0 && (
                <p className="text-white">No Stories posted yet.</p>
            )}
          {stories.map((elem)=>(
            <Link style={{ "textDecoration": "none", "color": "black"  }} to={`/story/${elem.id}`} key={elem.id}>
            {
              <Story key={elem.id} elem={elem} authUser={authUser}/>
            }
            </Link>
              
            ))}
          
          
        </div>
      </div>
    
  )
}

export default ViewAllStories
