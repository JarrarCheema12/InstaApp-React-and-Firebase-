import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { createUserPost } from "../../store/postSlice"

const CreatePost = () => {
    const dispatch = useDispatch()
    const authUser = useSelector(state => state.auth.user);


    const [postText, setPostText] = useState("")
    const navigate = useNavigate();

    const handleCreatePost = async () => {
        if (postText.trim() === "") {
            toast.error("post is empty")
            return
        }

        const resultAction = await dispatch(createUserPost({ text: postText, authUser }))
        if (createUserPost.fulfilled.match(resultAction)) {
            toast.success("Post Created Successfully")
            navigate("/")
        }
        else {
            toast.error(resultAction.payload)
        }
    }
    return (
        <div className='w-full min-h-screen bg-[#0a0a0a] flex items-center justify-center'>
            <div className='w-full max-w-xl bg-[#111] border border-[#1f1f1f] rounded-2xl p-10 flex flex-col gap-6'>

                <h1 className='text-white text-2xl font-bold tracking-tight'>Create Post</h1>

                <textarea
                    value={postText}
                    onChange={(e) => setPostText(e.target.value)}
                    placeholder='enter the post content'
                    rows={6}
                    className='bg-[#0a0a0a] border border-[#222] rounded-xl px-5 py-4 text-white text-base outline-none placeholder:text-[#333] focus:border-[#444] transition-colors resize-none'
                />

                <button
                    onClick={handleCreatePost}
                    className='w-full bg-white text-black text-sm font-bold py-3 rounded-xl hover:opacity-85 active:opacity-70 transition-opacity'
                >
                    CREATE POST
                </button>

            </div>
        </div>
    )
}

export default CreatePost
