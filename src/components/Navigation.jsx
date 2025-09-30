import React from 'react'
import { Zap, MapPin, Trophy, BarChart3, User } from 'lucide-react'

const navItems = [
  { id: 'actions', icon: Zap, label: 'Actions' },
  { id: 'rewards', icon: MapPin, label: 'Rewards' },
  { id: 'challenges', icon: Trophy, label: 'Challenges' },
  { id: 'impact', icon: BarChart3, label: 'Impact' },
  { id: 'profile', icon: User, label: 'Profile' },
]

export default function Navigation({ activeTab, setActiveTab }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-200">
      <div className="flex justify-around py-2">
        {navItems.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex flex-col items-center p-2 min-w-0 flex-1 ${
              activeTab === id 
                ? 'text-primary' 
                : 'text-textMuted hover:text-text'
            }`}
          >
            <Icon className="w-6 h-6 mb-1" />
            <span className="text-xs font-medium">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}