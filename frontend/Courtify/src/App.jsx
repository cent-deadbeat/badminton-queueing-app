import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import TournamentPage from './pages/TournamentPage.jsx'
import NavBar from './components/NavBar.jsx'
import TournamentHistory from './pages/TournamentHistory.jsx'
import PlayerStats from './pages/PlayerStats.jsx'
import Players from './pages/Players.jsx' 


const App = () => {
  return (
    <>
    <div className='flex min-h-screen'>
      <NavBar />
      {/* main content */}
      <div className='flex-1 bg-gray-100'> 
        <Routes>
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/tournament' element={<TournamentPage />} />
          <Route path='/tournament-history' element={<TournamentHistory />} />
          <Route path='/player-stats' element={<PlayerStats />} />
          <Route path='/players' element={<Players />} />
        </Routes>
      </div>
      
    
      
    </div>
    </>
  )
}

export default App