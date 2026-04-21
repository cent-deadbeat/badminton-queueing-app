import React from 'react'
import { useState } from 'react';
import axios from 'axios';


const EditTournamentPlayer = ({editingPlayer, editNickname, editSkillLevel, editStatus, setEditNickname, setEditSkillLevel, setEditStatus, setTrigger}) => {
    
      //Edit Players
    const handleEditPlayers = async (playerId) => {

        try {
        const response = await axios.put(`http://localhost:5001/api/player/${playerId}`, {  
            nickname: editNickname,
            skill_level: Number(editSkillLevel),
            status:editStatus,
        });
        console.log("SUCCESS:", response.data)

        setTrigger(prev => prev + 1)

        // close modal
        document.getElementById('edit_modal').close();
        } catch (error) {
        console.log("ERROR:", error)
        }
    }


  return (
    <>
    <dialog id="edit_modal" className="modal modal-bottom sm:modal-middle">
              <div className="modal-box min-w-none w-100">
                <h3 className="font-bold text-lg">Edit Player</h3>
                <div className='mt-4 justify-center items-center flex gap-4'>
                  <div className='w-80'>
                    
                    {/* form */}
                    <form onSubmit={(e) => {
                      e.preventDefault();
                      handleEditPlayers(editingPlayer?._id)}}>
                      
                    <fieldset className="fieldset w-full">
                      <legend className="fieldset-legend">Nickname?</legend>
                      <input type="text" className="input" placeholder="Type here" value={editNickname} onChange={(e) => setEditNickname(e.target.value)} />
                      <p className="label">Required</p>
                    </fieldset>
                    <fieldset className="fieldset">
                      <legend className="fieldset-legend">Skill Level</legend>
                      <select className="select" value={editSkillLevel} onChange={(e) => setEditSkillLevel(e.target.value)}>
                        <option value="" disabled={true}>How strong are you..?</option>
                        <option value={1}>Beginner — Basic rules</option>
                        <option value={2}>Novice — Can rally a bit</option>
                        <option value={3}>Intermediate — Understands basic strategies</option>
                        <option value={4}>Advanced — Can play competitively</option>
                        <option value={5}>Expert — Tournament-level</option>
                      </select>
                      <span className="label"></span>
                    </fieldset>
                    <fieldset className="fieldset">
                      <legend className="fieldset-legend">Status</legend>
                      <select className="select" value={editStatus} onChange={(e) => setEditStatus(e.target.value)}>
                        <option value="" disabled={true}>Are you still there..?</option>
                        <option value="Playing">Playing</option>
                        <option value="Waiting">Waiting</option>
                        <option value="Away">Away</option>
                      </select>
                      <span className="label"></span>
                    </fieldset>
                    <div className='flex justify-end mt-4'>
                      <button type='submit' className="btn hover:bg-[#376642] hover:text-white">Edit Player</button>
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

export default EditTournamentPlayer