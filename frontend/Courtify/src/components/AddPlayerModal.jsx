import React from 'react'
import { useState } from 'react';
import axios from 'axios';

const AddPlayerModal = ({modalId, setTrigger}) => {
     // for POST
      const [nickname, setNickname] = useState("");
      const [skillLevel, setSkillLevel] = useState(1);
      const [status, setStatus] = useState("");

     // POST Players
  const handleSubmitPlayers = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5001/api/player", {  
        nickname: nickname,
        skill_level: Number(skillLevel)
      });
      console.log("SUCCESS:", response.data)

      setNickname("");
      setSkillLevel(0);
      setTrigger(prev => prev + 1)

      // close modal
      document.getElementById('add_modal').close();
    } catch (error) {
      console.log("ERROR:", error)
    }
  }
  return (
    <>
    <dialog id={modalId} className="modal modal-bottom sm:modal-middle">
              <div className="modal-box min-w-none w-100">
                <h3 className="font-bold text-lg">Add Player</h3>
                <div className='mt-4 justify-center items-center flex gap-4'>
                  <div className='w-80'>
                    
                    {/* form */}
                    <form onSubmit={handleSubmitPlayers}>
                    <fieldset className="fieldset w-full">
                      <legend className="fieldset-legend">Nickname?</legend>
                      <input type="text" className="input" placeholder="Type here" value={nickname} onChange={(e) => setNickname(e.target.value)} />
                      <p className="label">Required</p>
                    </fieldset>
                    <fieldset className="fieldset">
                      <legend className="fieldset-legend">Skill Level</legend>
                      <select className="select" value={skillLevel} onChange={(e) => setSkillLevel(e.target.value)}>
                        <option value="" disabled={true}>How strong are you..?</option>
                        <option value={1}>Beginner — Basic rules</option>
                        <option value={2}>Novice — Can rally a bit</option>
                        <option value={3}>Intermediate — Understands basic strategies</option>
                        <option value={4}>Advanced — Can play competitively</option>
                        <option value={5}>Expert — Tournament-level</option>
                      </select>
                      <span className="label"></span>
                    </fieldset>
                    <div className='flex justify-end mt-4'>
                      <button type='submit' className="btn hover:bg-[#376642] hover:text-white">Add Player</button>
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
            </dialog></>
  )
}

export default AddPlayerModal