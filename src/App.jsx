import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Navigation from './components/Navigation'
import ActionHub from './components/ActionHub'
import RewardsMap from './components/RewardsMap'
import Challenges from './components/Challenges'
import ImpactDashboard from './components/ImpactDashboard'
import Profile from './components/Profile'
import { useEcoData } from './hooks/useEcoData'

function App() {
  const [activeTab, setActiveTab] = useState('actions')
  const { userData, updateUserData } = useEcoData()

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'actions':
        return <ActionHub userData={userData} updateUserData={updateUserData} />
      case 'rewards':
        return <RewardsMap userData={userData} updateUserData={updateUserData} />
      case 'challenges':
        return <Challenges userData={userData} updateUserData={updateUserData} />
      case 'impact':
        return <ImpactDashboard userData={userData} />
      case 'profile':
        return <Profile userData={userData} />
      default:
        return <ActionHub userData={userData} updateUserData={updateUserData} />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header userData={userData} />
      <main className="pb-20 pt-16">
        {renderActiveTab()}
      </main>
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  )
}

export default App