import React, { useState } from 'react'
import { MapPin, Coffee, ShoppingBag, Utensils, Gift } from 'lucide-react'
import RewardModal from './RewardModal'

const nearbyRewards = [
  {
    id: 1,
    business: 'Green Cafe',
    title: 'Free Coffee',
    description: 'Any size coffee drink',
    pointsCost: 50,
    icon: Coffee,
    distance: '0.2 mi',
    category: 'Food & Drink',
    featured: true
  },
  {
    id: 2,
    business: 'Eco Market',
    title: '10% Off Purchase',
    description: 'On any eco-friendly products',
    pointsCost: 100,
    icon: ShoppingBag,
    distance: '0.5 mi',
    category: 'Shopping'
  },
  {
    id: 3,
    business: 'Plant Bistro',
    title: 'Free Appetizer',
    description: 'With main course purchase',
    pointsCost: 75,
    icon: Utensils,
    distance: '0.8 mi',
    category: 'Food & Drink'
  },
  {
    id: 4,
    business: 'Zero Waste Store',
    title: 'Free Reusable Bag',
    description: 'Organic cotton tote bag',
    pointsCost: 30,
    icon: Gift,
    distance: '1.1 mi',
    category: 'Shopping'
  }
]

export default function RewardsMap({ userData, updateUserData }) {
  const [selectedReward, setSelectedReward] = useState(null)

  return (
    <div className="p-4 space-y-6">
      {/* Map Header */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold mb-2">Nearby Rewards</h2>
        <p className="text-textMuted">Redeem your points at local businesses</p>
      </div>

      {/* Points Display */}
      <div className="glass-card text-center">
        <div className="text-3xl font-bold text-primary">{userData.totalPoints}</div>
        <div className="text-textMuted">Available points</div>
      </div>

      {/* Map Simulation */}
      <div className="eco-card h-48 bg-gradient-to-br from-green-100 to-blue-100 relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-primary mx-auto mb-2" />
            <p className="text-textMuted">Interactive map view</p>
            <p className="text-sm text-textMuted">Showing {nearbyRewards.length} nearby rewards</p>
          </div>
        </div>
        
        {/* Mock pins */}
        <div className="absolute top-4 left-8 w-3 h-3 bg-accent rounded-full animate-pulse"></div>
        <div className="absolute top-12 right-12 w-3 h-3 bg-primary rounded-full animate-pulse"></div>
        <div className="absolute bottom-8 left-16 w-3 h-3 bg-impact rounded-full animate-pulse"></div>
        <div className="absolute bottom-16 right-8 w-3 h-3 bg-warning rounded-full animate-pulse"></div>
      </div>

      {/* Rewards List */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">Available Rewards</h3>
        <div className="space-y-3">
          {nearbyRewards.map((reward) => {
            const Icon = reward.icon
            const canAfford = userData.totalPoints >= reward.pointsCost
            
            return (
              <div
                key={reward.id}
                className={`eco-card cursor-pointer transition-all duration-200 ${
                  reward.featured ? 'border-2 border-accent' : ''
                } ${
                  canAfford ? 'hover:scale-102' : 'opacity-60'
                }`}
                onClick={() => canAfford && setSelectedReward(reward)}
              >
                {reward.featured && (
                  <div className="bg-accent text-white text-xs px-2 py-1 rounded-full inline-block mb-2">
                    Featured
                  </div>
                )}
                
                <div className="flex items-start justify-between">
                  <div className="flex items-start flex-1">
                    <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mr-3">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-text">{reward.title}</h4>
                      <p className="text-sm font-medium text-textMuted">{reward.business}</p>
                      <p className="text-sm text-textMuted mt-1">{reward.description}</p>
                      <div className="flex items-center mt-2">
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {reward.distance}
                        </span>
                        <span className="text-xs text-textMuted ml-2">{reward.category}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`points-badge ${!canAfford ? 'bg-gray-400' : ''}`}>
                      {reward.pointsCost} pts
                    </div>
                    {!canAfford && (
                      <p className="text-xs text-error mt-1">Need more points</p>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Reward Modal */}
      {selectedReward && (
        <RewardModal
          reward={selectedReward}
          userPoints={userData.totalPoints}
          onClose={() => setSelectedReward(null)}
          onRedeem={() => {
            updateUserData.redeemReward(selectedReward.pointsCost)
            setSelectedReward(null)
          }}
        />
      )}
    </div>
  )
}