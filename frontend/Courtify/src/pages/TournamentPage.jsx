import React from 'react'
import TopBar from '../components/TopBar.jsx'
import deleteIcon from '../assets/delete-icon.svg'
import editIcon from '../assets/edit-icon.svg'
import { useState, useEffect } from 'react'
import axios from 'axios'
import EditPlayerModal from '../components/EditPlayerModal.jsx'
import EditTournamentPlayer from '../components/EditTournamentPlayer.jsx'
import AddTournamentPlayer from '../components/AddTournamentPlayer.jsx'
import DeleteTournamentPlayer from '../components/DeleteTournamentPlayer.jsx'

const TournamentStarted = ({ tournamentStarted }) => {
  return (
    <>
      <TopBar tournamentStarted={tournamentStarted} />
      <div className='flex bg-[#e8f2e9] rounded-bl-lg pt-2'>
        <div className='w-full px-2 bg-[#e8f2e9] rounded-bl-lg'>
          
          <div className='bg-[#f7f9f4] min-w-full rounded-t-lg p-4 flex  items-center justify-start border-b border-l border-gray-300 font-[comfortaa]'>
            <h1 className='ml-3 font-bold text-[#424242]'>Courts </h1>
          </div>
          {/* Court Container */}
          <div className=' mb-2'>
            <div className='flex bg-[#f7f9f4] w-full h-95 rounded-b-lg border-b border-l border-gray-300'></div>
          </div>
          <div className='bg-[#f7f9f4] min-w-full rounded-t-lg p-4 flex  items-center justify-start border-b border-l border-gray-300 font-[comfortaa]'>
            <h1 className='ml-3 font-bold text-[#424242]'>Wait List </h1>
          </div>
          {/* WaitList Container */}
            <div className='flex bg-[#f7f9f4] w-full h-78 rounded-b-lg border-b border-l border-gray-300'></div>
        </div>
        
        <div className='mb-4'>
          <div className='bg-[#F5FBFF] w-58 hidden 2xl:block border-l border-b border-gray-300 h-[44.2vh] rounded-lg mr-2'></div>
          <div className='bg-[#F5FBFF] w-58 hidden 2xl:block border-l border-b border-gray-300 h-[44.2vh] rounded-lg mt-2 mr-2'></div>  
        </div>
      </div>

    </>
  )
}
 
const TournamentNotStarted = ({ tournamentStarted }) => {

  const [trigger, setTrigger] = useState(0);
  const [players, setPlayers] = useState([]);
  const [isLoading, setLoading] = useState(true);

//for PUT
        const [editingPlayer, setEditingPlayer] = useState(null);
        const [editNickname, setEditNickname] = useState("");
        const [editSkillLevel, setEditSkillLevel] = useState(1);
        const [editStatus, setEditStatus] = useState("");

        //for DELETE
          const [deletingPlayer, setDeletingPlayer] = useState("");
          const [isDeleting, setIsDeleting] = useState(false);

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
    document.getElementById('delete_modal').showModal()
  }

  const skillMap = {
    1: "Beginner",
    2: "Novice",
    3: "Intermediate",
    4: "Advanced",
    5: "Pro"
  };

  const skillColors = {
    1: "bg-gray-200 text-gray-700 w-30 px-3 py-1 rounded-full text-xs flex justify-center",
    2: "bg-green-200 text-green-700 w-30 px-3 py-1 rounded-full text-xs flex justify-center",
    3: "bg-blue-200 text-blue-800 w-30 px-3 py-1 rounded-full text-xs flex justify-center",
    4: "bg-orange-200 text-orange-700 w-30 px-3 py-1 rounded-full text-xs flex justify-center",
    5: "bg-red-200 text-red-700 w-30 px-3 py-1 rounded-full text-xs flex justify-center",
  }
  
  //const filteredTable = players.filter(player => player.in_game === true);
  const n = players.filter(player => player.in_game === true).length;
  
  const rowCounts = () => {
    return n > 6 ? n : 6 - n
  }

  const displayTableWithPlaceHolder = [

    ...players.filter(player => player.in_game === true),
    ...new Array(rowCounts()).fill('')

  ]

  return (
    <>
    {/* header */}
      {/* <TopBar tournamentStarted={tournamentStarted} /> */}
      <div className='flex bg-gray-100 rounded-bl-lg pt-8'>
        <div className='bg-gray-100 h-full w-full mx-5'>
          
          {/* Create Tournament Container */}
          <div className=' drop-shadow-sm'>
            <div className='px-2'>
              <div className='flex bg-white mt-2 p-8 w-full rounded-t-lg border-b border-l border-gray-200 justify-between items-center font-[comfortaa]'>
                <h1 className='font-bold text-[#424242]  pl-6'>Create New Tournament</h1>
                <h1 className='font-bold text-[#424242] pr-6'>Status: Not Started</h1>
              </div>
            </div>
            {/* input fields container */}
            <div className='px-2 font-[comfortaa] '>
              <div className='flex bg-white  w-full rounded-b-lg border-b border-l border-gray-200 p-4 justify-center items-center gap-10'>
                <fieldset className="fieldset w-1/3">
                  <legend className="fieldset-legend">Tournament name?</legend>
                  <input type="text" className="input" placeholder="Type here" />
                  <p className="label">Optional (Date as default)</p>
                </fieldset>
                <fieldset className="fieldset w-1/3">
                  <legend className="fieldset-legend">QM's name?</legend>
                  <input type="text" className="input" placeholder="Type here" />
                  <p className="label">Optional (Username as default)</p>
                </fieldset>
              </div>
            </div>
          </div>
          {/* List Container */}
          <div className=' drop-shadow-sm'>
            <div className='px-2 mt-2 font-[comfortaa]'>
              <div className='flex bg-white mt-2 p-4 w-full rounded-t-lg border-b border-l border-gray-200 justify-between items-center font-[comfortaa]'>
                <h1 className='font-bold text-[#424242]  pl-6'>Player list</h1>
                <button className='btn bg-[#478b4e] text-white' onClick={() => document.getElementById('add_modal').showModal()}>Add Player</button>
              </div>
              <div className='flex bg-white w-full rounded-b-lg border-b border-l border-gray-200 p-4'>
                <div className=' w-full '>
                  <div className='overflow-y-auto h-95 rounded-lg mb-4 flex justify-center'>
                    <div className='w-250 '>
                      <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100 drop-shadow-sm">
                        <table className="table">
                          {/* head */}
                          <thead className='bg-gray-100 text-black'>
                            <tr>
                              <th></th>
                              <th>Nickname</th>
                              <th>Skill Level</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                          {displayTableWithPlaceHolder.map((player, index) => (
                          
                            <tr key={index + 1}>
                              <th>{index + 1}</th>
                              <td>{player.nickname}</td>
                              <td className=''><p className={`${skillColors[player.skill_level]}`}>{skillMap[player.skill_level]}</p></td>
                              <td>
                              <button className={player.nickname === undefined ? " p-1 rounded-lg opacity-50" : "hover:bg-green-50 p-1 rounded-lg"}
                                onClick={()=> openEditModal(player)}>
                                  <img src={editIcon} alt="Edit Icon" className='h-5' />
                                </button>
                                <button className={player.nickname === undefined ? " p-1 rounded-lg opacity-50" : "hover:bg-green-50 p-1 rounded-lg"}
                                onClick={()=>  openDeleteModal(player)}>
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
                  <div className=' flex justify-center my-5 hover:drop-shadow-md'><button onClick={() => {}} className="btn btn-wide p-6  bg-[#478b4e] rounded-lg text-[#f3fff2] ">Start Tournament!</button></div>
                </div>

                <AddTournamentPlayer 
                modalId={'add_modal'} 
                setTrigger={setTrigger}
                players={players}
                skillMap={skillMap}/>

                <EditTournamentPlayer 
                modalId={'edit_modal'} 
                editNickname={editNickname} 
                editingPlayer={editingPlayer} 
                editStatus={editStatus} 
                setEditNickname={setEditNickname}
                setEditSkillLevel={setEditSkillLevel}
                setEditStatus={setEditStatus}
                setTrigger={setTrigger}
                editSkillLevel={editSkillLevel}  />

                <DeleteTournamentPlayer
                modalId={'delete_modal'}
                setDeletingPlayer={setDeletingPlayer}
                setIsDeleting={setIsDeleting}
                setTrigger={setTrigger} 
                deletingPlayer={deletingPlayer} 
                isDeleting={isDeleting} />
              </div>
            </div>
          </div>
          
        </div>
        <div className='mb-4'>
          <div className='bg-[#faf8fb] drop-shadow-sm w-58 hidden 2xl:block border-l border-b border-gray-300 h-[44.2vh] rounded-lg mt-2 mr-2'></div>
          <div className='bg-[#faf8fb] drop-shadow-sm w-58 hidden 2xl:block border-l border-b border-gray-300 h-[44.2vh] rounded-lg mt-2 mr-2'></div>  
        </div>
      </div>
    </>
  )
}

const TournamentPage = () => {
  const tournamentStarted = false
  return (
    <>
      {tournamentStarted ? <TournamentStarted tournamentStarted={tournamentStarted}/> : <TournamentNotStarted tournamentStarted={tournamentStarted}/>}
    </>
  )
}

export default TournamentPage