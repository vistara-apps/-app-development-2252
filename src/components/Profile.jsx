import React from 'react'
import { User, Settings, Trophy, Calendar, Zap, Target } from 'lucide-react'

export default function Profile({ userData }) {
  const levelProgress = (userData.totalPoints % 200) / 200 * 100 // Assuming 200 points per level

  return (
    <div className="p-4 space-y-6">
      {/* Profile Header */}
      <div className="eco-card text-center">
        <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-xl font-semibold">{userData.username}</h2>
        <p className="text-textMuted">{userData.fid}</p>
        <div className="flex justify-center space-x-4 mt-4">
          <div className="text-center">
            <div className="text-lg font-bold text-primary">Level {userData.level}</div>
            <div className="text-sm text-textMuted">Current level</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold text-accent">{userData.streakDays}</div>
            <div className="text-sm text-textMuted">Day streak</div>
          </div>
        </div>
        
        {/* Level Progress */}
        <div className="mt-4">
          <div className="flex justify-between text-sm mb-1">
            <span>Level {userData.level} Progress</span>
            <span>{Math.round(levelProgress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${levelProgress}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-4">
        <div className="eco-card text-center">
          <Zap className="w-8 h-8 text-primary mx-auto mb-2" />
          <div className="text-xl font-bold">{userData.totalPoints}</div>
          <div className="text-sm text-textMuted">Total Points</div>
        </div>
        <div className="eco-card text-center">
          <Target className="w-8 h-8 text-success mx-auto mb-2" />
          <div className="text-xl font-bold">{userData.totalCO2Saved}kg</div>
          <div className="text-sm text-textMuted">CO₂ Saved</div>
        </div>
      </div>

      {/* Achievements */}
      <div className="eco-card">
        <div className="flex items-center mb-4">
          <Trophy className="w-5 h-5 text-accent mr-2" />
          <h3 className="font-semibold">Achievements</h3>
        </div>
        <div className="space-y-2">
          {userData.achievements.map((achievement, index) => (
            <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3">
                <Trophy className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium">{achievement}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Account Info */}
      <div className="eco-card">
        <div className="flex items-center mb-4">
          <Settings className="w-5 h-5 text-textMuted mr-2" />
          <h3 className="font-semibold">Account</h3>
        </div>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-textMuted">Wallet Address</span>
            <span className="text-sm font-mono">
              {userData.walletAddress.slice(0, 6)}...{userData.walletAddress.slice(-4)}
            </span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-gray-100">
            <span className="text-textMuted">Member Since</span>
            <span className="text-sm">{new Date(userData.joinedAt).toLocaleDateString()}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-textMuted">Actions This Month</span>
            <span className="text-sm font-medium">{userData.actionsThisMonth}</span>
          </div>
        </div>
      </div>

      {/* Weekly Progress */}
      <div className="eco-card">
        <div className="flex items-center mb-4">
          <Calendar className="w-5 h-5 text-textMuted mr-2" />
          <h3 className="font-semibold">This Week</h3>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Weekly Goal Progress</span>
            <span>{userData.weeklyProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-primary to-success h-3 rounded-full transition-all duration-500"
              style={{ width: `${userData.weeklyProgress}%` }}
            ></div>
          </div>
          <div className="text-xs text-textMuted">
            Great job! You're on track to reach your weekly goal.
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <button className="w-full bg-surface border border-gray-200 py-3 px-4 rounded-lg font-medium text-left hover:bg-gray-50 transition-colors">
          <Settings className="w-4 h-4 inline mr-2 text-textMuted" />
          Notification Settings
        </button>
        <button className="w-full bg-surface border border-gray-200 py-3 px-4 rounded-lg font-medium text-left hover:bg-gray-50 transition-colors">
          <Trophy className="w-4 h-4 inline mr-2 text-textMuted" />
          View All Achievements
        </button>
      </div>
    </div>
  )
}