import React, { useEffect, useState } from 'react'
import TopBar from '../components/TopBar.jsx'
import editIcon from '../assets/edit-icon.svg'
import deleteIcon from '../assets/delete-icon.svg'
import axios from 'axios'
import AddPlayerModal from '../components/AddPlayerModal.jsx'
import EditPlayerModal from '../components/EditPlayerModal.jsx'
import DeletePlayerModal from '../components/DeletePlayerModal.jsx'


const ManagePlayers = () => {
  const [players, setPlayers] = useState([]);
  const [isLoading, setLoading] = useState(true);
  //this triggers the useEffect everytime a function is called
  const [trigger, setTrigger] = useState(0);

        //for PUT
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [editNickname, setEditNickname] = useState("");
  const [editSkillLevel, setEditSkillLevel] = useState(0);
  const [editStatus, setEditStatus] = useState("");

  //for DELETE
  const [deletingPlayer, setDeletingPlayer] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // GET Players
  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const response = await axios.get("http://localhost:5001/api/player");
        setPlayers(response.data)
        console.log(response.data)
      } catch (error) {
        console.log("failed to fetch players")
        console.log(error)
      }
      finally{
        setLoading(false)
      }
    }
    fetchPlayers();
  },[trigger]);

  const openEditModal = (player) => {
    setEditingPlayer(player);
    setEditNickname(player.nickname);
    setEditSkillLevel(player.skill_level);
    setEditStatus(player.status);
    document.getElementById('edit_modal').showModal()
  }

  const openDeleteModal = (player) => {
        setDeletingPlayer(player);
        setIsDeleting(player);
        document.getElementById('delete_modal').showModal()
  }

  const skillMap = {
    1: "Beginner",
    2: "Novice",
    3: "Intermediate",
    4: "Advanced",
    5: "Pro"
  };

  return (
    <>
      <TopBar tournamentStarted={true} />
      <div className='flex bg-[#e8f2e9] rounded-bl-lg pt-2 font-bold'>
        <div className='w-full px-2 bg-[#e8f2e9] rounded-bl-lg'>
          <div className='bg-[#f7f9f4] min-w-full rounded-t-lg p-4 flex items-center justify-start border-b border-l border-gray-300 font-[comfortaa] font-bold'>

            {/* ADD PLAYER MODAL */}
            <AddPlayerModal 
            modalId={'add_modal'}
            setTrigger={setTrigger}
             />
            {/* EDIT PLAYER MODAL */}
            <EditPlayerModal 
              modalId={'edit_modal'} 
              editNickname={editNickname} 
              editingPlayer={editingPlayer} 
              editStatus={editStatus} 
              setEditNickname={setEditNickname}
              setEditSkillLevel={setEditSkillLevel}
              setEditStatus={setEditStatus}
              setTrigger={setTrigger}
              editSkillLevel={editSkillLevel}  />
              {/* DELETE PLAYER MODAL */}
              <DeletePlayerModal 
              modalId={'delete_modal'} 
              isDeleting={isDeleting}
              deletingPlayer={deletingPlayer}
              setDeletingPlayer={setDeletingPlayer}
              setIsDeleting={setDeletingPlayer}
              setTrigger={setTrigger} /> 

            <h1 className='ml-3 font-bold text-[#222222]'>Manage Players </h1>
            {/* Add Player Dialog Button */}
            <button className="btn ml-auto bg-[#376642] hover:bg-green-700 text-white" 
            onClick={()=>document.getElementById('add_modal').showModal()}>Add Player</button>
          </div>
          {/* Players Container */}
          <div className=' mb-2'>
            <div>
              <div className='flex bg-[#f7f9f4] w-full h-185 rounded-b-lg border-b border-l border-gray-300'>
                <div className='w-full p-2 overflow-y-auto'>
                  {/* table */}
                  <div className='overflow-x-auto rounded-box border border-base-content/5 bg-base-100 font-[comfortaa]'>
                    <table className="table">
                      {/* head */}
                      <thead>
                        <tr>
                          <th></th>
                          <th>Nickname</th>
                          <th>Skill Level</th>
                          {/* Status coule be: Available, Idle, Playing */}
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {players.length > 0 && players.map((player, index) => (
                          <tr key={index + 1}>
                          <th>{index + 1}</th>
                          <td>{player.nickname}</td>
                          <td>{skillMap[player.skill_level]}</td>
                          <td className={`${player.status === 'Away' ? 'text-red-600' : 
                                            player.status === 'Playing' ? 'text-green-600' : 
                                            player.status === 'Waiting' ? 'text-yellow-500' : 'text-gray-200'}`}>{player.status}</td>
                          <td>
                            {/* EDIT PLAYER MODAL */}
                            <button className='hover:bg-green-50 p-1 rounded-lg mr-4'
                              onClick={()=> openEditModal(player)}>
                              <img src={editIcon} alt="Edit Icon" className='h-5' />
                            </button>
                            {/* DELETE PLAYER MODAL */}     
                            <button className='hover:bg-green-50 p-1 rounded-lg'
                            onClick={()=> openDeleteModal(player)}>
                              <img src={deleteIcon} alt="Delete Icon" className='h-5 ' />
                            </button> 
                          </td>
                        </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='mb-4'>
          <div className='bg-[#F5FBFF] w-58 hidden 2xl:block border-l border-b border-gray-300 h-[44.2vh] rounded-lg mr-2'></div>
          <div className='bg-[#F5FBFF] w-58 hidden 2xl:block border-l border-b border-gray-300 h-[44.2vh] rounded-lg mt-2 mr-2'></div>  
        </div>
      </div>
    </>
  )
}

const Players = () => {
  return (
    <>
    <ManagePlayers />
    </>
  )
}

export default Players