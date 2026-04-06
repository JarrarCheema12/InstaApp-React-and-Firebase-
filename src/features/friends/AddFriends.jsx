import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers, markRequestSent, unmarkRequestSent, sendFriendRequestToUser, cancelFriendRequestToUser } from '../../store/friendSlice';
const AddFriends = () => {
    const dispatch = useDispatch()
    const authUser = useSelector((state) => state.auth.user)
    const users = useSelector((state) => state.friends.availableUsers)
    const loaded = useSelector((state) => state.friends.loading)
    useEffect(() => {
        const getUsers = async () => {
            await dispatch(fetchUsers({
                currentUserId: authUser.uid,
                currentFriends: authUser.friends || []
            }))

        };
        getUsers();
    }, []);

    const handleAddFriends = async (userId, username) => {
        const res = await dispatch(sendFriendRequestToUser({ fromUserId: authUser.uid, toUserId: userId }))
        if (res) {
            toast.success(`Friend request sent to ${username}!`);
            dispatch(markRequestSent(userId))
        }
    };

    const handleCancelRequest = async (userId, username) => {
        const res = await dispatch(cancelFriendRequestToUser({ fromUserId: authUser.uid, toUserId: userId }))
        if (res) {
            toast.success(`Request cancelled for ${username}`);
            dispatch(unmarkRequestSent(userId));
        }
    };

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

                        {elem.requestSent ? (
                            <button
                                onClick={() => handleCancelRequest(elem.id, elem.username)}
                                className='text-sm font-bold px-5 py-2.5 rounded-xl border border-red-900 text-red-500 hover:bg-red-950 transition-colors'
                            >
                                Cancel Request
                            </button>
                        ) : (
                            <button
                                onClick={() => handleAddFriends(elem.id, elem.username)}
                                className='text-sm font-bold px-5 py-2.5 rounded-xl bg-white text-black hover:opacity-85 active:opacity-70 transition-opacity'
                            >
                                Add Friend
                            </button>
                        )}
                    </div>
                ))
            )}
        </div>
    )
}

export default AddFriends
