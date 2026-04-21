import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import plusIcon from '../assets/plus-icon.svg'

const AddTournamentPlayer = ({modalId, setTrigger, players, skillMap}) => {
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
        skill_level: Number(skillLevel),
        in_game: true,
      });
      console.log("SUCCESS:", response.data)

      setNickname("");
      setSkillLevel(1);
      setTrigger(prev => prev + 1)

      // close modal
      document.getElementById('add_modal').close();
    } catch (error) {
      console.log("ERROR:", error)
    }
  }

  const handleAddExistingPlayers = async (player) => {

    try {
        const response = await axios.put(`http://localhost:5001/api/player/${player._id}`, {
            in_game: true
        });
        console.log("SUCCESS:", response.data)
        setTrigger(prev => prev + 1)
    } catch (error) {
        console.log("ERROR:", error)
    }
  }

  return (
    <>
    <dialog id={modalId} className="modal modal-bottom sm:modal-middle backdrop-blur-xs">
            <div className="modal-box w-[820px] max-w-none pb-0)">
                <div className='p-5'>
                    <h3 className="font-bold text-lg">New Player?</h3>
                    <p className='text-xs text-gray-500'>Add a new participant in this tournament</p>
                </div>
                <div className='flex  '>
                    <div className='border-r border-gray-300'>
                        <div className='mt-4 justify-center items-center flex gap-4'>
                        <div className='w-90'>
                            
                            {/* form */}
                            <form onSubmit={handleSubmitPlayers}>
                            <fieldset className="fieldset w-full">
                            <legend className="fieldset-legend">Nickname<p className='text-red-500 text-sm'>*</p></legend>
                            <input type="text" className="input" placeholder="Type here" value={nickname} onChange={(e) => setNickname(e.target.value)} />
                            <p className="label w-80 break-words whitespace-normal text-[11px]">This name will be used to identify the player in tournament matches.</p>
                            </fieldset>
                            <fieldset className="fieldset">
                            <legend className="fieldset-legend">Skill Level<p className='text-red-500 text-sm'>*</p></legend>
                            <select className="select" value={skillLevel} onChange={(e) => setSkillLevel(e.target.value)}>
                                <option value="" disabled={true}>How strong are you..?</option>
                                <option value={1}>Beginner — Basic rules</option>
                                <option value={2}>Novice — Can rally a bit</option>
                                <option value={3}>Intermediate — Understands basic strategies</option>
                                <option value={4}>Advanced — Can play competitively</option>
                                <option value={5}>Expert — Tournament-level</option>
                            </select>
                            <p className="label w-80 break-words whitespace-normal text-[11px]">Choose the player's skill level to help match appropriate opponents.</p>
                            </fieldset>
                            <div className='flex  mt-4'>
                            <button type='submit' className="btn hover:bg-[#376642] hover:text-white">Add Player</button>
                            </div>
                            <div className='flex bg-green-100 rounded-lg p-2 py-3 mt-4 w-80 justify-center text-[11px] text-green-600'>Players are immediately added to the tournament.</div>
                            </form>
                        </div>
                        </div>
                    </div>
                    
                    <div className='ml-10'>
                        <h1>Add Existing Players</h1>
                        <p className='text-xs text-gray-500'>Players already added on Players Menu.</p>
                        <div className=' rounded-lg mt-5 h-90 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]'>
                            <table className="table">
                                {/* head */}
                                <thead className='bg-gray-100'>
                                    <tr className='text-black'>
                                        <th>#</th>
                                        <th>Nickname</th>
                                        <th>Skill Level</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {players.length > 0 && players.filter(player => player.in_game === false).map((player, index) => (
                                    <tr key={index + 1}>
                                        <th>{index + 1}</th>
                                        <td><div className=' overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] w-20'>{player.nickname}</div></td>
                                        <td>{skillMap[player.skill_level]}</td>
                                        <td className='flex justify-center'>
                                            {/* EDIT PLAYER MODAL */}
                                            <button className='hover:bg-green-50 p-1 rounded-lg mr-4'
                                            onClick={()=> handleAddExistingPlayers(player)}>
                                            <img src={plusIcon} alt="plus-icon" className='h-5' />
                                            </button>
                                        </td>
                                    </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div> 
                    </div>
                </div>
                
                  <div className="modal-action">
                    <form method="dialog">
                    {/* if there is a button in form, it will close the modal */}
                      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                    </form>
                  </div>
                <div className='flex items-center justify-between mt-8 py-8 h-8 border-t border-gray-300 text-gray-400 text-lg'>
                    <div className='flex items-center'>🛈 <div className='text-[12px] ml-2'>Tip: You can add more players later.</div></div>
                    <form method="dialog"><button className='btn'>close</button></form>
                    
                </div>
            </div>
            </dialog></>
  )
}

export default AddTournamentPlayer