import React from 'react'
import { useState } from 'react'
import axios from 'axios';

const DeletePlayerModal = ({ setDeletingPlayer, setIsDeleting, setTrigger, deletingPlayer, isDeleting}) => {
      //for DELETE

    const handleDeletePlayers = async (playerId) => {

        try {
        const response = await axios.delete(`http://localhost:5001/api/player/${playerId}`);
        console.log("SUCCESS:", response.data)

        setTrigger(prev => prev + 1)
        setDeletingPlayer(null);

        // close modal
        document.getElementById('delete_modal').close();
        } catch (error) {
        console.log("ERROR:", error)
        }
        finally{
        setIsDeleting(false)
        }
    }

  return (
    <>
        <dialog id="delete_modal" className="modal modal-bottom sm:modal-middle">
            <div className="modal-box">
                <p className=" text-lg">Are you sure you're going to delete <strong>{deletingPlayer?.nickname}</strong>?</p>
                <p className='mt-4'>This action cannot be undone.</p>
                <div className='mt-4 justify-center items-center flex gap-4'>
                    <div className='w-110'>
                        {/* form */}
                        <form onSubmit={(e) => {
                        e.preventDefault();
                        handleDeletePlayers(deletingPlayer?._id)}}>
                            <div className='flex justify-end mt-4'>
                                <button type='submit' className="btn hover:bg-red-600 hover:text-white" >Delete Player</button>
                            </div>
                        </form>
                    </div>
                </div>
                <div className="modal-action">
                    <form method="dialog">
                    {/* if there is a button in form, it will close the modal */}
                      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                </div>
            </div>
        </dialog>
    </>
  )
}

export default DeletePlayerModal