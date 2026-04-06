import React from 'react'
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeUserFriend, fetchUserFriendsWithUnread } from '../../store/friendSlice';


const MyFriends = () => {
    const dispatch = useDispatch()
    const authUser = useSelector((state) => state.auth.user)
    const users = useSelector((state) => state.friends.friends)
    const loaded = useSelector((state) => state.friends.loading)

    useEffect(() => {
        const getUsers = async () => {
            await dispatch(fetchUserFriendsWithUnread(authUser.uid))
        };
        getUsers();
    }, []);

    const handleFriendDelete = async (theIdoFCurrentAuthUserfriendIdToBeDeleted, usernameOFCurrentAuthUserfriendIdToBeDeleted) => {
        const res = await dispatch(removeUserFriend({ user: authUser.uid, friendId: theIdoFCurrentAuthUserfriendIdToBeDeleted }));
        if (res.meta.requestStatus === "fulfilled") {
            toast.success(`Unfriended:  ${usernameOFCurrentAuthUserfriendIdToBeDeleted}!`);
        }

    }
    return loaded ? <h1>Loading...</h1> : (
        <div className='w-full min-h-screen bg-[#0a0a0a] p-8 flex flex-col gap-3'>
            {users.length === 0 ? (
                <p className='text-center text-[#444] text-base font-semibold uppercase tracking-widest mt-20'>No Users Available</p>
            ) : (
                users.map((elem, index) => (
                    <div
                        key={elem.id}
                        className='flex items-center justify-between px-6 py-5 bg-[#111] border border-[#1f1f1f] rounded-2xl'
                    >
                        <div className='flex items-center gap-4'>
                            <span className='text-[#333] text-sm font-mono'>{String(index + 1).padStart(2, '0')}</span>
                            <p className='text-white text-lg font-semibold'>{elem.username}</p>
                        </div>

                        <div className='flex items-center gap-3'>
                            <Link
                                to={`/chatFriend/${elem.id}`}
                                state={{ friend: elem, authUser: authUser }}
                                className={`text-sm font-bold px-5 py-2.5 rounded-xl transition-opacity hover:opacity-85 active:opacity-70 ${elem.hasUnread
                                        ? 'bg-red-500 text-white'
                                        : 'bg-white text-black'
                                    }`}
                            >
                                {elem.hasUnread ? 'Chat •' : 'Chat'}
                            </Link>

                            <button
                                onClick={() => handleFriendDelete(elem.id, elem.username)}
                                className='text-[#333] hover:text-red-500 transition-colors text-lg px-2'
                            >
                                ✕
                            </button>
                        </div>

                    </div>
                ))
            )}
        </div>
    )
}

export default MyFriends
