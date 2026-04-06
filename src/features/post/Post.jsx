import { useState } from "react"
import { deletePost, editPost, toggleLikePost, addComment, fetchComments, deleteComment, toggleLikeComment } from "../../firebase/fireStoreFunctions"
import toast from "react-hot-toast"
import { auth } from "../../firebase/firebase"
import { EditUserPost, DeleteUserPost } from "../../store/postSlice"
import { useDispatch } from "react-redux"
const Post = ({ elem, authUser }) => {


  const dispatch = useDispatch()

  const [isEditing, setIsEditing] = useState(false)
  const [EditText, setEditText] = useState("")
  const [likes, setLikes] = useState(elem.likes || [])
  const [comment, setComment] = useState(false)
  const [CommentEditText, setCommentEditText] = useState("")


  const [display, setDisplay] = useState(false)
  const [displayComment, setDisplayComment] = useState(null)
  const [commentLoaded, setCommentLoaded] = useState(false)

  const isLiked = authUser && likes.includes(authUser.uid)




  const handlePostDelete = async () => {
    try {
      await dispatch(DeleteUserPost({ postId: elem.id }));
      toast.success("Post deleted Successfully")

    } catch (error) {
      console.log(error);
    }
  }
  const handlePost = () => {
    setIsEditing(true)
    setEditText(elem.text)
  }
  const handleEditPostSave = async () => {
    try {
      await dispatch(EditUserPost({
        postId: elem.id,
        newText: EditText
      }));

      toast.success("Post edited successfully");
      setIsEditing(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleLike = async () => {
    if (!authUser) return

    try {
      await toggleLikePost(elem.id, authUser.uid, isLiked)

      setLikes(prev =>
        isLiked
          ? prev.filter(id => id !== authUser.uid)
          : [...prev, authUser.uid]
      )
    } catch (error) {
      console.log(error)
    }
  }
  const handleComment = () => {
    setComment(true)
  }
  const handlePostComment = async () => {
    if (!CommentEditText.trim()) return

    try {
      await addComment(elem.id, authUser, CommentEditText)
      toast.success("comment added successfully")
      setCommentEditText("")
      setComment(false)

      const result = await fetchComments(elem.id)
      setDisplayComment(result)
      setDisplay(false)
      setCommentLoaded(true)


    } catch (error) {
      console.log(error);

    }

  }
  const handleDisplayComments = async () => {
    if (display) {
      setDisplay(false)
      return
    }
    if (!commentLoaded) {
      try {
        const result = await fetchComments(elem.id)
        setDisplayComment(result)
        setDisplay(true)
        setCommentLoaded(true)
      } catch (error) {
        console.log(error);
      }
    }
    setDisplay(true)
  }

  const handleDeleteComment = async (commentId) => {
    try {
      await deleteComment(commentId)
      toast.success("Comment deleted successfully")
      setDisplayComment(prev =>
        prev.filter(comment => comment.id !== commentId)
      )

    } catch (error) {
      console.log(error);

    }
  }
  const handleCommentLike = async (commentId, userId, isLiked) => {
    try {
      await toggleLikeComment(commentId, userId, isLiked);
      isLiked ? toast.success("comment unliked successfully") : toast.success("comment liked successfully")
      setDisplayComment(prev => prev.map(comment => comment.id === commentId ? { ...comment, likes: isLiked ? comment.likes.filter(id => id !== userId) : [...comment.likes, userId] } : comment)
      )
    } catch (error) {
      console.log(error);

    }
  }
  return (

    <div className="bg-[#111] border border-[#1f1f1f] rounded-2xl p-6 flex flex-col gap-4 relative">

      <div className="flex justify-between items-start">
        <div>
          <p className="text-[#555] text-xs font-semibold uppercase tracking-widest">Posted by</p>
          <h3 className="text-white text-lg font-semibold mt-0.5">{elem.username}</h3>
        </div>

        {authUser && authUser.uid === elem.userId && (
          <div className="flex items-center gap-2">
            <button
              onClick={handlePost}
              className="text-lg font-bold px-4 py-2 rounded-xl border border-[#222] text-[#777] hover:text-white hover:border-[#444] transition-colors"
            >
              Edit
            </button>
            <button
              onClick={handlePostDelete}
              className="text-lg font-bold px-4 py-2 rounded-xl border border-red-900 text-red-500 hover:bg-red-950 transition-colors"
            >
              Delete
            </button>
          </div>
        )}
      </div>

      <p className="text-white text-base leading-relaxed">{elem.text}</p>

      <div className="flex items-center gap-4 pt-1">
        <button
          onClick={handleLike}
          className={`text-md font-bold transition-colors ${isLiked ? "text-red-500" : "text-[#444] hover:text-[#777]"}`}
        >
          ❤️ {likes.length}
        </button>

        <button
          onClick={handleDisplayComments}
          className="text-md font-bold text-[#555] hover:text-white transition-colors"
        >
          {display ? "Hide Comments" : "View Comments"}
        </button>

        {authUser && (
          <button
            onClick={handleComment}
            className="text-md font-bold text-[#555] hover:text-white transition-colors ml-auto"
          >
            + Comment
          </button>
        )}
      </div>

      {comment && (
        <div className="flex flex-col gap-3 pt-2">
          <textarea
            value={CommentEditText}
            onChange={(e) => setCommentEditText(e.target.value)}
            rows={3}
            className="bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-white text-md outline-none placeholder:text-[#333] focus:border-[#444] transition-colors resize-none"
          />
          <div className="flex gap-3">
            <button onClick={handlePostComment} className="text-md font-bold px-5 py-2.5 rounded-xl bg-white text-black hover:opacity-85 transition-opacity">Save</button>
            <button onClick={() => setComment(false)} className="text-md font-bold px-5 py-2.5 rounded-xl border border-red-900 text-red-500 hover:bg-red-950 transition-colors">Cancel</button>
          </div>
        </div>
      )}

      {isEditing && (
        <div className="flex flex-col gap-3 pt-2">
          <textarea
            value={EditText}
            onChange={(e) => setEditText(e.target.value)}
            rows={3}
            className="bg-[#0a0a0a] border border-[#222] rounded-xl px-4 py-3 text-white text-md outline-none placeholder:text-[#333] focus:border-[#444] transition-colors resize-none"
          />
          <div className="flex gap-3">
            <button onClick={handleEditPostSave} className="text-md font-bold px-5 py-2.5 rounded-xl bg-white text-black hover:opacity-85 transition-opacity">Save</button>
            <button onClick={() => setIsEditing(false)} className="text-md font-bold px-5 py-2.5 rounded-xl border border-red-900 text-red-500 hover:bg-red-950 transition-colors">Cancel</button>
          </div>
        </div>
      )}

      {display && (
        <div className="flex flex-col gap-3 pt-2 border-t border-[#1f1f1f]">
          {displayComment.map((e) => {
            const postOwner = authUser && authUser.uid === elem.userId;
            const commentOwner = authUser && authUser.uid === e.userId;
            const commentLiked = authUser && (e.likes || []).includes(authUser.uid);

            return (
              <div key={e.id} className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-[#555] text-xs font-semibold">{e.username} </span>
                  <span className="text-white text-md">{e.text}</span>
                </div>

                {(postOwner || commentOwner) && (
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      onClick={() => handleCommentLike(e.id, authUser.uid, commentLiked)}
                      className={`text-md font-bold transition-colors ${commentLiked ? "text-red-500" : "text-[#444] hover:text-[#777]"}`}
                    >
                      ❤️ {e.likes ? e.likes.length : 0}
                    </button>
                    <button
                      onClick={() => handleDeleteComment(e.id)}
                      className="text-[#333] hover:text-red-500 transition-colors text-base"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

    </div>
  )
}
export default Post