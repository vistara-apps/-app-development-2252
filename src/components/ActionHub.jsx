import React, { useState } from 'react'
import { Footprints, Bike, Recycle, TreePine, Camera, Play, Square } from 'lucide-react'
import ActionModal from './ActionModal'

const actionTypes = [
  { 
    id: 'walk', 
    icon: Footprints, 
    label: 'Walk', 
    color: 'bg-green-500',
    points: 24,
    co2Impact: 0.36,
    description: 'GPS-tracked walking'
  },
  { 
    id: 'bike', 
    icon: Bike, 
    label: 'Bike', 
    color: 'bg-blue-500',
    points: 35,
    co2Impact: 0.8,
    description: 'GPS-tracked cycling'
  },
  { 
    id: 'recycle', 
    icon: Recycle, 
    label: 'Recycle', 
    color: 'bg-purple-500',
    points: 15,
    co2Impact: 0.2,
    description: 'Photo verification'
  },
  { 
    id: 'plant', 
    icon: TreePine, 
    label: 'Plant', 
    color: 'bg-emerald-500',
    points: 50,
    co2Impact: 1.2,
    description: 'Photo verification'
  },
]

export default function ActionHub({ userData, updateUserData }) {
  const [selectedAction, setSelectedAction] = useState(null)
  const [isTracking, setIsTracking] = useState(false)
  const [trackingType, setTrackingType] = useState(null)

  const handleActionStart = (actionType) => {
    if (actionType.id === 'walk' || actionType.id === 'bike') {
      setIsTracking(true)
      setTrackingType(actionType)
      // Simulate GPS tracking
      setTimeout(() => {
        setIsTracking(false)
        setTrackingType(null)
        updateUserData.addAction({
          type: actionType.id,
          points: actionType.points,
          co2Impact: actionType.co2Impact
        })
        // Show success feedback
        alert(`Great ${actionType.label}! +${actionType.points} points, ${actionType.co2Impact}kg CO2 saved`)
      }, 3000) // 3 second demo
    } else {
      setSelectedAction(actionType)
    }
  }

  return (
    <div className="p-4 space-y-6">
      {/* Streak Display */}
      <div className="glass-card text-center">
        <div className="flex items-center justify-center mb-2">
          <div className="text-2xl">🔥</div>
        </div>
        <h2 className="text-xl font-semibold">{userData.streakDays}-day streak!</h2>
        <p className="text-textMuted">Keep logging actions to maintain your streak</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="eco-card text-center">
          <div className="text-2xl font-bold text-primary">{userData.actionsThisMonth}</div>
          <div className="text-sm text-textMuted">Actions this month</div>
        </div>
        <div className="eco-card text-center">
          <div className="text-2xl font-bold text-impact">{userData.totalCO2Saved}kg</div>
          <div className="text-sm text-textMuted">CO2 saved</div>
        </div>
      </div>

      {/* Active Tracking */}
      {isTracking && (
        <div className="eco-card bg-primary text-white text-center animate-pulse-scale">
          <div className="flex items-center justify-center mb-2">
            <Play className="w-6 h-6 mr-2" />
            <span className="font-semibold">Tracking {trackingType.label}...</span>
          </div>
          <p className="text-sm opacity-90">GPS is monitoring your activity</p>
          <button 
            onClick={() => {
              setIsTracking(false)
              setTrackingType(null)
            }}
            className="mt-3 bg-white text-primary px-4 py-2 rounded-lg font-medium"
          >
            <Square className="w-4 h-4 inline mr-1" />
            Stop Tracking
          </button>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Log an eco-action</h3>
        <div className="grid grid-cols-2 gap-3">
          {actionTypes.map((action) => {
            const Icon = action.icon
            return (
              <button
                key={action.id}
                onClick={() => handleActionStart(action)}
                disabled={isTracking}
                className={`eco-card hover:scale-105 active:scale-95 transition-transform duration-150 ${
                  isTracking ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <div className="flex flex-col items-center p-4">
                  <div className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center mb-3`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-semibold text-text">{action.label}</h4>
                  <p className="text-xs text-textMuted mt-1">{action.description}</p>
                  <div className="points-badge mt-2">+{action.points} pts</div>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Recent Actions */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Recent actions</h3>
        <div className="space-y-2">
          {userData.recentActions.map((action) => (
            <div key={action.id} className="eco-card flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center mr-3">
                  {action.type === 'walk' && <Footprints className="w-4 h-4 text-white" />}
                  {action.type === 'bike' && <Bike className="w-4 h-4 text-white" />}
                  {action.type === 'recycle' && <Recycle className="w-4 h-4 text-white" />}
                  {action.type === 'plant' && <TreePine className="w-4 h-4 text-white" />}
                </div>
                <div>
                  <div className="font-medium capitalize">{action.type}</div>
                  <div className="text-sm text-textMuted">{action.date}</div>
                </div>
              </div>
              <div className="points-badge">+{action.points}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Action Modal */}
      {selectedAction && (
        <ActionModal
          action={selectedAction}
          onClose={() => setSelectedAction(null)}
          onComplete={(actionData) => {
            updateUserData.addAction(actionData)
            setSelectedAction(null)
            alert(`Great ${actionData.type}! +${actionData.points} points, ${actionData.co2Impact}kg CO2 saved`)
          }}
        />
      )}
    </div>
  )
}