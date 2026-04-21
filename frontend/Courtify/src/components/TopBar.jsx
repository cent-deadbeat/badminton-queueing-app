import React from 'react'

const TopBar = ({ tournamentStarted }) => {
  const activeTournament = tournamentStarted ? 'Ongoing Tournament' : 'No Active Tournament'
  return (
    <>
        <div className='bg-[#d7ebd2] min-w-full rounded-tl-lg p-3 flex  items-center justify-end mt-2 border-b border-gray-400 font-[comfortaa]'>
            <h1 className={`${activeTournament === 'Ongoing Tournament' ? 'bg-green-300' : 'bg-red-300'} p-2 mr-3 rounded-lg text-sm font-bold text-[#424242]`}>{activeTournament}</h1>
        </div>
    </>
  )
}

export default TopBar