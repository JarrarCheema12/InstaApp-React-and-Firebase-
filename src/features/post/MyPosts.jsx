import { Navbar } from "../../components/Navbar"
import { Link } from "react-router-dom"
import { useEffect} from "react"
import Post from "./Post"
import { useSelector,useDispatch } from "react-redux"
import { fetchUserPosts,EditUserPost, DeleteUserPost } from "../../store/postSlice"

const MyPosts = () =>{

  const dispatch = useDispatch()
  const authUser = useSelector(state => state.auth.user);
  const posts = useSelector(state=>state.posts.myPosts)

  useEffect(() => {
  const getPosts = async () => {
    try {
      dispatch(fetchUserPosts(authUser.uid))
    } catch (error) {
      console.log(error)
    }
  }

  getPosts()
}, [])
    
  const handleDeletePost = async (postId) => {
      await dispatch(DeleteUserPost({ postId: postId }));
      toast.success("Post deleted Successfully")
  };
  const handleEditPost = async (postId, newText) => { 
    await dispatch(EditUserPost({
        postId: postId,
        newText: newText
      }));

      toast.success("Post edited successfully");
  }
  return (
    <div className='w-full min-h-screen bg-[#0a0a0a] flex flex-col'>

  {/* Nav */}
  <div className='px-8 py-5 border-b border-[#1f1f1f] flex items-center gap-4'>
    <Link
      to="/createPost"
      className='text-sm font-bold px-5 py-2.5 rounded-xl bg-white text-black hover:opacity-85 active:opacity-70 transition-opacity'
    >
      Create Post
    </Link>
    <Link
      to="/"
      className='text-sm font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'
    >
      Home
    </Link>
  </div>

  {/* Posts */}
  <div className="flex-1 flex justify-center items-start py-10 px-4">
    <div className="w-full max-w-2xl flex flex-col gap-3">
      {posts.length === 0 ? (
        <p className="text-center text-[#444] text-base font-semibold uppercase tracking-widest mt-20">
          No posts yet.
        </p>
      ) : (
        posts.map((elem) => (
          <Post key={elem.id} elem={elem} authUser={authUser} onDelete={handleDeletePost} onEdit={handleEditPost} />
        ))
      )}
    </div>
  </div>

</div>
  )
}
export default MyPosts