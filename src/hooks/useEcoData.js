import { useState, useEffect } from 'react'

const initialUserData = {
  fid: 'eco_user_123',
  username: 'EcoWarrior',
  walletAddress: '0x742d35Cc6635C0532925a3b8D9C18B7a1234567',
  totalPoints: 1250,
  level: 8,
  streakDays: 12,
  totalCO2Saved: 45.6,
  joinedAt: '2024-01-15',
  actionsThisMonth: 28,
  weeklyProgress: 85,
  achievements: ['7-day Streak', 'First Walk', 'Photo Verified'],
  recentActions: [
    { id: 1, type: 'walk', points: 24, date: '2024-01-20', verified: true },
    { id: 2, type: 'recycle', points: 15, date: '2024-01-19', verified: true },
    { id: 3, type: 'bike', points: 35, date: '2024-01-18', verified: true },
  ]
}

export function useEcoData() {
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('ecoUserData')
    return saved ? JSON.parse(saved) : initialUserData
  })

  useEffect(() => {
    localStorage.setItem('ecoUserData', JSON.stringify(userData))
  }, [userData])

  const updateUserData = (updates) => {
    setUserData(prev => ({ ...prev, ...updates }))
  }

  const addAction = (action) => {
    const newAction = {
      id: Date.now(),
      ...action,
      date: new Date().toISOString().split('T')[0],
      verified: true
    }
    
    setUserData(prev => ({
      ...prev,
      totalPoints: prev.totalPoints + action.points,
      totalCO2Saved: prev.totalCO2Saved + (action.co2Impact || 0),
      actionsThisMonth: prev.actionsThisMonth + 1,
      recentActions: [newAction, ...prev.recentActions.slice(0, 4)],
      streakDays: prev.streakDays + (Math.random() > 0.5 ? 1 : 0) // Simulate streak logic
    }))
  }

  const redeemReward = (pointsCost) => {
    setUserData(prev => ({
      ...prev,
      totalPoints: prev.totalPoints - pointsCost
    }))
  }

  return {
    userData,
    updateUserData,
    addAction,
    redeemReward
  }
}