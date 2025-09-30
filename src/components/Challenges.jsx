import React, { useState } from 'react'
import { Trophy, Users, Clock, Coins } from 'lucide-react'
import ChallengeModal from './ChallengeModal'

const challenges = [
  {
    id: 1,
    title: 'City Walk Week',
    description: 'Collective goal: 1000 miles walked by all participants',
    type: 'community',
    status: 'active',
    timeLeft: '3 days',
    entryFee: '0.002 ETH',
    prizePool: '0.1 ETH',
    participants: 847,
    progress: 67,
    userRank: 12,
    targetMetric: 'miles walked',
    targetValue: 1000,
    currentValue: 670
  },
  {
    id: 2,
    title: 'Zero Waste January',
    description: 'Individual challenge: Log 30 recycling actions this month',
    type: 'individual',
    status: 'active',
    timeLeft: '8 days',
    entryFee: '0.001 ETH',
    prizePool: '0.05 ETH',
    participants: 324,
    progress: 85,
    userRank: 5,
    targetMetric: 'recycling actions',
    targetValue: 30,
    currentValue: 26
  },
  {
    id: 3,
    title: 'Plant Paradise',
    description: 'Community planting challenge - 500 trees planted',
    type: 'community',
    status: 'upcoming',
    timeLeft: 'Starts in 2 days',
    entryFee: '0.0015 ETH',
    prizePool: '0.08 ETH',
    participants: 156,
    progress: 0,
    targetMetric: 'trees planted',
    targetValue: 500,
    currentValue: 0
  }
]

export default function Challenges({ userData, updateUserData }) {
  const [selectedChallenge, setSelectedChallenge] = useState(null)

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-success'
      case 'upcoming': return 'text-warning'
      case 'completed': return 'text-textMuted'
      default: return 'text-textMuted'
    }
  }

  const getStatusBg = (status) => {
    switch (status) {
      case 'active': return 'bg-success bg-opacity-10 border-success'
      case 'upcoming': return 'bg-warning bg-opacity-10 border-warning'
      case 'completed': return 'bg-gray-100 border-gray-300'
      default: return 'bg-gray-100 border-gray-300'
    }
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">Challenges</h2>
        <p className="text-textMuted">Compete with others and win prizes</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="eco-card text-center">
          <Trophy className="w-8 h-8 text-accent mx-auto mb-2" />
          <div className="text-lg font-semibold">2</div>
          <div className="text-sm text-textMuted">Active challenges</div>
        </div>
        <div className="eco-card text-center">
          <Coins className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-lg font-semibold">0.25 ETH</div>
          <div className="text-sm text-textMuted">Total prizes</div>
        </div>
      </div>

      {/* Active Challenges */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Available Challenges</h3>
        <div className="space-y-4">
          {challenges.map((challenge) => (
            <div
              key={challenge.id}
              className={`eco-card cursor-pointer hover:scale-102 transition-transform duration-200 border-2 ${getStatusBg(challenge.status)}`}
              onClick={() => setSelectedChallenge(challenge)}
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <h4 className="font-semibold text-lg mr-2">{challenge.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full bg-opacity-20 ${getStatusColor(challenge.status)}`}>
                      {challenge.status}
                    </span>
                  </div>
                  <p className="text-textMuted text-sm mb-3">{challenge.description}</p>
                </div>
              </div>

              <div className="space-y-3">
                {/* Progress Bar */}
                {challenge.status === 'active' && (
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{challenge.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${challenge.progress}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-textMuted">
                      {challenge.currentValue} / {challenge.targetValue} {challenge.targetMetric}
                    </div>
                  </div>
                )}

                {/* Challenge Info */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1 text-textMuted" />
                    <span className="text-textMuted">{challenge.timeLeft}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1 text-textMuted" />
                    <span className="text-textMuted">{challenge.participants} joined</span>
                  </div>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                  <div>
                    <div className="text-sm text-textMuted">Entry Fee</div>
                    <div className="font-semibold">{challenge.entryFee}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-textMuted">Prize Pool</div>
                    <div className="font-semibold text-primary">{challenge.prizePool}</div>
                  </div>
                </div>

                {challenge.status === 'active' && challenge.userRank && (
                  <div className="bg-primary bg-opacity-10 rounded-lg p-2 text-center">
                    <span className="text-sm font-medium text-primary">
                      You're ranked #{challenge.userRank}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Challenge Modal */}
      {selectedChallenge && (
        <ChallengeModal
          challenge={selectedChallenge}
          onClose={() => setSelectedChallenge(null)}
          onJoin={(challengeId) => {
            // Simulate joining challenge
            alert(`Joined ${selectedChallenge.title}! Entry fee: ${selectedChallenge.entryFee}`)
            setSelectedChallenge(null)
          }}
        />
      )}
    </div>
  )
}