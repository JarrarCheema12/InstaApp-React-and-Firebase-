import { Navbar } from "./Navbar"
import { Link } from "react-router-dom"
import { fetchPosts } from "../firebase/fireStoreFunctions"
import { useEffect, useState } from "react"
import Post from "../features/post/Post"
import { useSelector, useDispatch } from 'react-redux'
import { setAllPosts } from "../store/postSlice"
import { fetchAllPosts } from "../store/postSlice"
import toast from "react-hot-toast"
import { fetchUserPendingRequests } from '../store/friendSlice';



const HomePage = () => {
  const dispatch = useDispatch();
  const authUser = useSelector(state => state.auth.user);
  const posts = useSelector(state => state.posts.allPosts);
  const loading = useSelector(state => state.posts.loading);
  const pendingCount = useSelector((state) => state.friends.pendingRequests.length)
  console.log(pendingCount);

  const [copyPosts, setCopyPosts] = useState([])
  useEffect(() => {
    const getPosts = async () => {

      const resultAction = await dispatch(fetchAllPosts())
      await dispatch(fetchUserPendingRequests(authUser.uid))

    }

    getPosts()
  }, [dispatch])


  return loading ? <h1>Loading...</h1> : (
    <div className='w-full min-h-screen bg-[#0a0a0a] flex flex-col'>

      <div className='px-8 py-5 border-b border-[#1f1f1f] flex items-center gap-3 flex-wrap'>
        <Link to="/createPost" className='text-lg font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
          Create Post
        </Link>
        <Link to="/myPosts" className='text-lg font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
          My Posts
        </Link>
        <Link to="/addFriends" className='text-lg font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
          Add Friends
        </Link>

        <Link to="/pendingFriendRequests" className='relative text-lg font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
          Friend Requests
          {pendingCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {pendingCount}
            </span>
          )}
        </Link>

        <Link to="/myFriends" className='text-lg font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
          My Friends
        </Link>
        <Link to="/Story" className='text-lg font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
          Stories
        </Link>
      </div>

      <div className="flex-1 flex justify-center items-start py-10 px-4">
        <div className="w-full max-w-2xl flex flex-col gap-3">
          <h1 className="text-white text-xl font-bold tracking-tight mb-2">Recent Posts</h1>
          {posts.map((elem) => (
            <Post key={elem.id} elem={elem} authUser={authUser} />
          ))}
        </div>
      </div>

    </div>
  )
}
export default HomePage