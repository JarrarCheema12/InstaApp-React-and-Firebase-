import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { createUserStory } from "../../store/storySlice"
import { Link } from "react-router-dom"


const CreateStory = () => {
    const dispatch = useDispatch()
    const authUser = useSelector(state => state.auth.user);


    const [storyText, setStoryText] = useState("")
    const navigate = useNavigate();

    const handleCreateStory = async () => {
        if (storyText.trim() === "") {
            toast.error("story is empty")
            return
        }

        const resultAction = await dispatch(createUserStory({ text: storyText, authUser }))
        if (createUserStory.fulfilled.match(resultAction)) {
            toast.success("Story Created Successfully")
            navigate("/")
        }
        else {
            toast.error(resultAction.payload)
        }
    }
    return (
        <div className='w-full min-h-screen bg-[#0a0a0a] flex flex-col'>

            <div className='px-8 py-5 border-b border-[#1f1f1f] flex items-center gap-4'>
                <Link to="/" className='text-sm font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
                    Home
                </Link>
                <Link to="/Story" className='text-sm font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
                    Stories
                </Link>
                <Link to="/myStories" className='text-sm font-bold px-5 py-2.5 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors'>
                    My Stories
                </Link>
            </div>

            <div className='flex-1 flex items-center justify-center px-4'>
                <div className='w-full max-w-xl bg-[#111] border border-[#1f1f1f] rounded-2xl p-10 flex flex-col gap-6'>
                    <h1 className='text-white text-2xl font-bold tracking-tight'>Create Story</h1>

                    <textarea
                        value={storyText}
                        onChange={(e) => setStoryText(e.target.value)}
                        placeholder='enter the story content'
                        rows={6}
                        className='bg-[#0a0a0a] border border-[#222] rounded-xl px-5 py-4 text-white text-base outline-none placeholder:text-[#333] focus:border-[#444] transition-colors resize-none'
                    />

                    <button
                        onClick={handleCreateStory}
                        className='w-full bg-white text-black text-sm font-bold py-3 rounded-xl hover:opacity-85 active:opacity-70 transition-opacity'
                    >
                        CREATE STORY
                    </button>
                </div>
            </div>

        </div>
    )
}

export default CreateStory
