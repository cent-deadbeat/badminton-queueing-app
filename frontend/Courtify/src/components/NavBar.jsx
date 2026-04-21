import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import shuttleIcon  from '../assets/shuttle-icon.svg'
import dashboardIcon from '../assets/dashboard-icon.svg'
import tournamentIcon from '../assets/tournament-icon.svg'
import historyIcon from '../assets/history-icon.svg'
import statsIcon from '../assets/stats-icon.svg'
import playersIcon from '../assets/players-icon.svg'
import logoutIcon from '../assets/logout-icon.svg'
import { useState } from 'react'

const MainLayout = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const getActiveButtonFromPath = () => {
    const path = location.pathname;
    if (path === "/dashboard") return "dashboard";
    if (path === "/tournament") return "tournament";
    if (path === "/tournament-history") return "tournament-history"
    if (path === "/player-stats") return "player-stats";
    if (path === "/players") return "players";
  }

  const activeButton = getActiveButtonFromPath();

  return (
    <>
      {/* sidebar container ---- could add this for responsiveness "hidden lg:block"*/}
      <div className='bg-[#f9f9f9] w-60 border-r border-gray-200'>
        {/* sidebar header */}
        <div className='flex flex-col h-screen w-55 font-[arial] text-[15px] text-black'>
          <div className=''>
            <div onClick={() => {navigate('/')}} className=' w-full pl-2 h-18 flex items-center  text-xl font-bold font-[comfortaa] hover:text-[#FFD400]'><img src={shuttleIcon} alt="Shuttle Icon" className='h-12 p-2 hover:fill-yellow-200' />Courtify</div>
          </div>
          {/* sidebar links */}
          <button onClick={() => {
            navigate('/dashboard')
          }} className={` w-full p-3 mt-2 ${activeButton === 'dashboard' ? 'bg-[#dce5e2] border-r-3 border-[#bfcec9] text-gray-700' : 'text-[#444a50]'} rounded-r-lg text-left flex items-center hover:bg-[#dce5e2]`}><img src={dashboardIcon} alt="Dashboard Icon" className='h-8 p-1 pr-2 translate-y-[-2px]' />Dashboard</button>
          <button onClick={() => {
            navigate('/tournament')
          }} className={` w-full p-3 mt-2 ${activeButton === 'tournament' ? 'bg-[#dce5e2] border-r-3 border-[#bfcec9] text-gray-700' : 'text-[#444a50]'} rounded-r-lg text-left flex items-center hover:bg-[#dce5e2] `}><img src={tournamentIcon} alt="Tournament Icon" className='h-8 p-1 pr-2' />Active Tournament</button>
          <button onClick={() => {
            navigate('/tournament-history')
          }} className={` w-full p-3 mt-2 ${activeButton === 'tournament-history' ? 'bg-[#dce5e2] border-r-3 border-[#bfcec9] text-gray-700' : 'text-[#444a50]'} rounded-r-lg text-left flex items-center hover:bg-[#dce5e2] `}><img src={historyIcon} alt="History Icon" className='h-8 p-1 pr-2 translate-y-[-2px]' />Tournament History</button>
          <button onClick={() => {
            navigate('/player-stats')
          }} className={` w-full p-3 mt-2 ${activeButton === 'player-stats' ? 'bg-[#dce5e2] border-r-3 border-[#bfcec9] text-gray-700' : 'text-[#444a50]'} rounded-r-lg text-left flex items-center hover:bg-[#dce5e2] `}><img src={statsIcon} alt="Stats Icon" className='h-8 p-1 pr-2  translate-y-[-4px]' />Player Stats</button>
          <button onClick={() => {
            navigate('/players')
          }} className={` w-full p-3 mt-2 ${activeButton === 'players' ? 'bg-[#dce5e2] border-r-3 border-[#bfcec9] text-gray-700' : 'text-[#444a50]'} rounded-r-lg text-left flex items-center hover:bg-[#dce5e2] `}><img src={playersIcon} alt="Players Icon" className='h-8 p-1 pr-2' />Players</button>
          <div className='mt-auto border-t-1 py-1 border-gray-300'>
          <button onClick={() => navigate('/logout')} className='w-full p-3 bg-[#dce5e2] border-r-3 border-[#bfcec9] text-gray-700 rounded-r-lg text-left flex items-center hover:bg-[#dce5e2] '><img src={logoutIcon} alt="Logout Icon" className='h-8 p-1 pr-2' />Logout</button>
          </div>
        </div>
          
      </div>
        
    </>
  )
}

export default MainLayout