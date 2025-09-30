import React from 'react'
import { Leaf, Bell } from 'lucide-react'

export default function Header({ userData }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface shadow-card">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Leaf className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-text">EcoRewards</h1>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <div className="points-badge">
              {userData.totalPoints} pts
            </div>
          </div>
          <button className="p-2 rounded-full bg-bg">
            <Bell className="w-5 h-5 text-textMuted" />
          </button>
        </div>
      </div>
    </header>
  )
}