import React from 'react'
import { X, Trophy, Users, Clock, Target, Coins } from 'lucide-react'

export default function ChallengeModal({ challenge, onClose, onJoin }) {
  const isActive = challenge.status === 'active'
  const isUpcoming = challenge.status === 'upcoming'
  const canJoin = isActive || isUpcoming

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold">Challenge Details</h3>
          <button onClick={onClose} className="p-1">
            <X className="w-5 h-5 text-textMuted" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {/* Challenge Header */}
          <div className="text-center">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Trophy className="w-8 h-8 text-primary" />
            </div>
            <h4 className="font-semibold text-lg">{challenge.title}</h4>
            <p className="text-textMuted mt-1">{challenge.description}</p>
          </div>

          {/* Progress (if active) */}
          {isActive && (
            <div className="eco-card bg-gray-50">
              <div className="flex justify-between text-sm mb-2">
                <span>Overall Progress</span>
                <span>{challenge.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                <div 
                  className="bg-primary h-3 rounded-full transition-all duration-300"
                  style={{ width: `${challenge.progress}%` }}
                ></div>
              </div>
              <div className="text-sm text-textMuted">
                {challenge.currentValue} / {challenge.targetValue} {challenge.targetMetric}
              </div>
            </div>
          )}

          {/* Challenge Info Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="eco-card bg-gray-50 text-center">
              <Clock className="w-6 h-6 text-textMuted mx-auto mb-1" />
              <div className="text-sm text-textMuted">Time</div>
              <div className="font-semibold">{challenge.timeLeft}</div>
            </div>
            <div className="eco-card bg-gray-50 text-center">
              <Users className="w-6 h-6 text-textMuted mx-auto mb-1" />
              <div className="text-sm text-textMuted">Participants</div>
              <div className="font-semibold">{challenge.participants}</div>
            </div>
          </div>

          {/* Prize Information */}
          <div className="eco-card bg-primary bg-opacity-5 border border-primary border-opacity-20">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center">
                <Coins className="w-5 h-5 text-primary mr-2" />
                <span className="font-medium">Prize Pool</span>
              </div>
              <span className="text-xl font-bold text-primary">{challenge.prizePool}</span>
            </div>
            <div className="text-sm text-textMuted">
              Distributed among top performers based on ranking
            </div>
          </div>

          {/* Target Metric */}
          <div className="eco-card bg-gray-50">
            <div className="flex items-center mb-2">
              <Target className="w-5 h-5 text-textMuted mr-2" />
              <span className="font-medium">Challenge Goal</span>
            </div>
            <div className="text-sm text-textMuted">
              {challenge.type === 'individual' ? 'Personal target' : 'Community target'}: {challenge.targetValue} {challenge.targetMetric}
            </div>
          </div>

          {/* User Rank (if active and participating) */}
          {isActive && challenge.userRank && (
            <div className="eco-card bg-accent bg-opacity-10 border border-accent border-opacity-20 text-center">
              <div className="text-lg font-bold text-accent">#{challenge.userRank}</div>
              <div className="text-sm text-textMuted">Your current rank</div>
            </div>
          )}

          {/* Entry Fee */}
          <div className="border-t border-gray-200 pt-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Entry Fee:</span>
              <span className="text-lg font-bold">{challenge.entryFee}</span>
            </div>
            <div className="text-xs text-textMuted mt-1">
              Paid via MiniKit transaction
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          {canJoin ? (
            <button
              onClick={() => onJoin(challenge.id)}
              className="action-button w-full"
            >
              {isUpcoming ? 'Join Challenge' : 'Join Now'}
            </button>
          ) : (
            <div className="text-center py-3 text-textMuted">
              Challenge completed
            </div>
          )}
          
          <button
            onClick={onClose}
            className="w-full py-3 text-textMuted hover:text-text transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}