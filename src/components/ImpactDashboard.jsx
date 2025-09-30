import React, { useState } from 'react'
import { TrendingUp, Leaf, TreePine, Award, Share, Coins } from 'lucide-react'

export default function ImpactDashboard({ userData }) {
  const [showMintModal, setShowMintModal] = useState(false)

  const impactStats = [
    {
      label: 'CO2 Saved',
      value: `${userData.totalCO2Saved}kg`,
      icon: Leaf,
      color: 'text-success',
      bgColor: 'bg-success bg-opacity-10'
    },
    {
      label: 'Tree Equivalent',
      value: `${Math.round(userData.totalCO2Saved / 22)} trees`,
      icon: TreePine,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100'
    },
    {
      label: 'Actions Logged',
      value: userData.actionsThisMonth,
      icon: TrendingUp,
      color: 'text-impact',
      bgColor: 'bg-impact bg-opacity-10'
    },
    {
      label: 'Achievements',
      value: userData.achievements.length,
      icon: Award,
      color: 'text-accent',
      bgColor: 'bg-accent bg-opacity-10'
    }
  ]

  const monthlyData = [
    { month: 'Sep', co2: 8.2, actions: 15 },
    { month: 'Oct', co2: 12.4, actions: 22 },
    { month: 'Nov', co2: 18.7, actions: 31 },
    { month: 'Dec', co2: userData.totalCO2Saved, actions: userData.actionsThisMonth },
  ]

  const handleMintNFT = () => {
    // Simulate NFT minting
    alert('Impact NFT minted successfully! Check your wallet.')
    setShowMintModal(false)
  }

  const handleShare = () => {
    // Simulate Farcaster sharing
    alert('Impact shared on Farcaster! 🌱')
  }

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">Impact Dashboard</h2>
        <p className="text-textMuted">Your environmental contribution</p>
      </div>

      {/* Impact Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {impactStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="eco-card text-center">
              <div className={`w-12 h-12 ${stat.bgColor} rounded-full flex items-center justify-center mx-auto mb-3`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-xl font-bold text-text">{stat.value}</div>
              <div className="text-sm text-textMuted">{stat.label}</div>
            </div>
          )
        })}
      </div>

      {/* Monthly Progress Chart */}
      <div className="eco-card">
        <h3 className="font-semibold mb-4">Monthly Progress</h3>
        <div className="space-y-4">
          {monthlyData.map((month, index) => (
            <div key={month.month} className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-12 text-sm font-medium text-textMuted">{month.month}</div>
                <div className="flex-1 mx-4">
                  <div className="flex items-center space-x-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-success h-2 rounded-full transition-all duration-500"
                        style={{ width: `${(month.co2 / 50) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium">{month.co2}kg CO₂</div>
                <div className="text-xs text-textMuted">{month.actions} actions</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Local Impact */}
      <div className="glass-card bg-gradient-to-r from-green-50 to-blue-50">
        <div className="flex items-center mb-3">
          <div className="w-8 h-8 bg-success rounded-full flex items-center justify-center mr-3">
            <TrendingUp className="w-4 h-4 text-white" />
          </div>
          <h3 className="font-semibold">Local Impact</h3>
        </div>
        <p className="text-textMuted text-sm">
          Your actions helped improve local air quality from <span className="font-medium text-warning">Moderate</span> to <span className="font-medium text-success">Good</span> this month!
        </p>
      </div>

      {/* Achievements */}
      <div className="eco-card">
        <h3 className="font-semibold mb-4">Recent Achievements</h3>
        <div className="space-y-2">
          {userData.achievements.map((achievement, index) => (
            <div key={index} className="flex items-center p-2 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center mr-3">
                <Award className="w-4 h-4 text-white" />
              </div>
              <span className="font-medium">{achievement}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Monthly Impact NFT */}
      <div className="eco-card bg-primary bg-opacity-5 border border-primary border-opacity-20">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-semibold text-primary">December 2024 Impact NFT</h3>
            <p className="text-sm text-textMuted">Mint your monthly contribution</p>
          </div>
          <Coins className="w-8 h-8 text-primary" />
        </div>
        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
          <div>
            <div className="text-textMuted">Actions</div>
            <div className="font-semibold">{userData.actionsThisMonth}</div>
          </div>
          <div>
            <div className="text-textMuted">CO₂ Saved</div>
            <div className="font-semibold">{userData.totalCO2Saved}kg</div>
          </div>
        </div>
        <button
          onClick={() => setShowMintModal(true)}
          className="action-button w-full mb-2"
        >
          Mint Impact NFT ($1.00)
        </button>
      </div>

      {/* Share Actions */}
      <div className="flex space-x-3">
        <button
          onClick={handleShare}
          className="flex-1 bg-surface border border-primary text-primary py-3 px-4 rounded-lg font-medium hover:bg-primary hover:text-white transition-colors duration-200"
        >
          <Share className="w-4 h-4 inline mr-2" />
          Share Impact
        </button>
      </div>

      {/* Mint NFT Modal */}
      {showMintModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg max-w-sm w-full p-6">
            <h3 className="text-lg font-semibold mb-4">Mint Impact NFT</h3>
            
            <div className="eco-card bg-gray-50 mb-4">
              <h4 className="font-medium mb-2">December 2024 Impact</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>Actions logged:</span>
                  <span className="font-medium">{userData.actionsThisMonth}</span>
                </div>
                <div className="flex justify-between">
                  <span>CO₂ saved:</span>
                  <span className="font-medium">{userData.totalCO2Saved}kg</span>
                </div>
                <div className="flex justify-between">
                  <span>Tree equivalent:</span>
                  <span className="font-medium">{Math.round(userData.totalCO2Saved / 22)} trees</span>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mb-4 p-3 border rounded-lg">
              <span>Minting cost:</span>
              <span className="font-semibold">$1.00</span>
            </div>

            <div className="space-y-3">
              <button onClick={handleMintNFT} className="action-button w-full">
                Confirm Mint
              </button>
              <button
                onClick={() => setShowMintModal(false)}
                className="w-full py-3 text-textMuted hover:text-text transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}