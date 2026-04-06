import React from 'react'
import { useEffect } from 'react';
import toast from 'react-hot-toast';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUserPendingRequests, acceptUserFriendRequest, rejectUserFriendRequest } from '../../store/friendSlice';

const PendingFriendRequest = () => {
    const dispatch = useDispatch()
    const authUser = useSelector((state) => state.auth.user)
    const users = useSelector((state) => state.friends.pendingRequests)
    const loading = useSelector((state) => state.friends.loading)

    useEffect(() => {
        const getUsers = async () => {
            await dispatch(fetchUserPendingRequests(authUser.uid))
        };
        getUsers();
    }, []);

    const handleAccept = async (fromUserId, username) => {
        const res = await dispatch(acceptUserFriendRequest({ fromUserId, toUserId: authUser.uid }));
        if (res.meta.requestStatus === "fulfilled") {
            toast.success(`You are now friends with ${username}!`);
        }
    };

    const handleReject = async (fromUserId, username) => {
        const res = await dispatch(rejectUserFriendRequest({ fromUserId, toUserId: authUser.uid }));
        if (res.meta.requestStatus === "fulfilled") {
            toast.success(`Declined request of:  ${username}!`);
        }
    };
    return loading ? <h1>Loading...</h1> : (
        <div className='w-full min-h-screen bg-[#0a0a0a] p-8 flex flex-col gap-3'>
            {users.length === 0 ? (
                <p className='text-center text-[#444] text-base font-semibold uppercase tracking-widest mt-20'>No Friend Requests.</p>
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
                            <button
                                onClick={() => handleAccept(elem.from, elem.username)}
                                className='text-sm font-bold px-5 py-2.5 rounded-xl bg-white text-black hover:opacity-85 active:opacity-70 transition-opacity'
                            >
                                Accept
                            </button>
                            <button
                                onClick={() => handleReject(elem.from, elem.username)}
                                className='text-sm font-bold px-5 py-2.5 rounded-xl border border-red-900 text-red-500 hover:bg-red-950 transition-colors'
                            >
                                Reject
                            </button>
                        </div>

                    </div>
                ))
            )}
        </div>
    )
}

export default PendingFriendRequest
