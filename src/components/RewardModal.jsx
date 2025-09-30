import React, { useState } from 'react'
import { X, QrCode, Clock, MapPin } from 'lucide-react'
import QRCode from 'qrcode'

export default function RewardModal({ reward, userPoints, onClose, onRedeem }) {
  const [showQR, setShowQR] = useState(false)
  const [qrCodeUrl, setQrCodeUrl] = useState('')

  const handleRedeem = async () => {
    // Generate QR code
    const redemptionHash = `reward_${reward.id}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    try {
      const qrUrl = await QRCode.toDataURL(redemptionHash)
      setQrCodeUrl(qrUrl)
      setShowQR(true)
      onRedeem()
    } catch (error) {
      console.error('Error generating QR code:', error)
    }
  }

  if (showQR) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-surface rounded-lg max-w-sm w-full p-6 text-center">
          <h3 className="text-lg font-semibold mb-4">Reward QR Code</h3>
          
          <div className="mb-4">
            <img src={qrCodeUrl} alt="QR Code" className="w-48 h-48 mx-auto border rounded-lg" />
          </div>
          
          <div className="space-y-3 mb-6">
            <div className="flex items-center justify-center text-warning">
              <Clock className="w-4 h-4 mr-1" />
              <span className="text-sm">Expires in 5 minutes</span>
            </div>
            <p className="text-sm text-textMuted">
              Show this QR code to the cashier at {reward.business}
            </p>
          </div>
          
          <button onClick={onClose} className="action-button w-full">
            Done
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-sm w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Redeem Reward</h3>
          <button onClick={onClose} className="p-1">
            <X className="w-5 h-5 text-textMuted" />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mx-auto mb-3">
              <reward.icon className="w-8 h-8 text-primary" />
            </div>
            <h4 className="font-semibold text-lg">{reward.title}</h4>
            <p className="text-textMuted">{reward.business}</p>
          </div>

          <div className="eco-card bg-gray-50">
            <p className="text-sm text-textMuted mb-2">Description:</p>
            <p className="font-medium">{reward.description}</p>
          </div>

          <div className="flex items-center text-textMuted">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">{reward.distance} away</span>
          </div>

          <div className="flex justify-between items-center py-3 border-t border-gray-200">
            <span className="font-medium">Cost:</span>
            <span className="points-badge text-lg">{reward.pointsCost} pts</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-textMuted">Your balance:</span>
            <span className="font-medium">{userPoints} pts</span>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={handleRedeem}
            disabled={userPoints < reward.pointsCost}
            className="action-button w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <QrCode className="w-4 h-4 mr-2 inline" />
            Redeem for {reward.pointsCost} points
          </button>
          
          <button
            onClick={onClose}
            className="w-full py-3 text-textMuted hover:text-text transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}