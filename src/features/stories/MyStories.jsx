import { Navbar } from "../../components/Navbar"
import { Link } from "react-router-dom"
import { useEffect } from "react"
import Story from "./Story"
import { useSelector, useDispatch } from "react-redux"
import { fetchUserStories } from "../../store/storySlice"
import { useNavigate } from "react-router-dom"
import MyStoriesHandler from "./MyStoriesHandler"
const MyStories = () => {

  const dispatch = useDispatch()
  const authUser = useSelector(state => state.auth.user);
  const stories = useSelector(state => state.stories.myStories)
  const loading = useSelector(state => state.stories.loading)

  useEffect(() => {
    const getStories = async () => {
      try {
        dispatch(fetchUserStories(authUser.uid))
      } catch (error) {
        console.log(error)
      }
    }

    getStories()
  }, [])

  const navigate = useNavigate();

  const handleStoryDelete = async () => {

    try {
      await dispatch(DeleteUserStory({ storyId: elem.id }));
      toast.success("Story deleted Successfully")
      navigate("/")
    } catch (error) {
      console.log(error);
    }
  }
  return loading ? <h1>Loading...</h1> : (
    <div className='w-full min-h-screen bg-[#0a0a0a] flex flex-col'>

      <div className='px-8 py-5 border-b border-[#1f1f1f] flex items-center gap-4'>
        <Link to="/createStory" className='text-sm font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
          Create Story
        </Link>
        <Link to="/Story" className='text-sm font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
          Stories
        </Link>
        <Link to="/" className='text-sm font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
          Home
        </Link>
      </div>

      <div className="flex-1 px-8 py-8">
        {stories.length === 0 ? (
          <p className="text-center text-[#444] text-base font-semibold uppercase tracking-widest mt-20">
            No stories yet.
          </p>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            {stories.map((elem) => (
              <MyStoriesHandler key={elem.id} elem={elem} authUser={authUser} />
            ))}
          </div>
        )}
      </div>

    </div>


  )
}
export default MyStories