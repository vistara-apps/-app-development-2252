import React, { useState } from 'react'
import { Camera, X, Check } from 'lucide-react'

export default function ActionModal({ action, onClose, onComplete }) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [photoTaken, setPhotoTaken] = useState(false)

  const handlePhotoCapture = () => {
    setIsProcessing(true)
    // Simulate photo processing
    setTimeout(() => {
      setIsProcessing(false)
      setPhotoTaken(true)
    }, 2000)
  }

  const handleComplete = () => {
    onComplete({
      type: action.id,
      points: action.points,
      co2Impact: action.co2Impact
    })
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg max-w-sm w-full p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Log {action.label}</h3>
          <button onClick={onClose} className="p-1">
            <X className="w-5 h-5 text-textMuted" />
          </button>
        </div>

        <div className="text-center mb-6">
          <div className={`w-16 h-16 ${action.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
            <action.icon className="w-8 h-8 text-white" />
          </div>
          <p className="text-textMuted">{action.description}</p>
          <div className="mt-2">
            <span className="points-badge">+{action.points} points</span>
            <span className="ml-2 text-sm text-impact">{action.co2Impact}kg CO2</span>
          </div>
        </div>

        {!photoTaken ? (
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Camera className="w-12 h-12 text-textMuted mx-auto mb-2" />
              <p className="text-textMuted">Take a photo to verify your action</p>
            </div>
            
            <button
              onClick={handlePhotoCapture}
              disabled={isProcessing}
              className="action-button w-full"
            >
              {isProcessing ? 'Processing...' : 'Take Photo'}
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-success bg-opacity-10 border border-success rounded-lg p-4 text-center">
              <Check className="w-8 h-8 text-success mx-auto mb-2" />
              <p className="text-success font-medium">Photo verified!</p>
              <p className="text-sm text-textMuted">AI detected {action.id} activity</p>
            </div>
            
            <button
              onClick={handleComplete}
              className="action-button w-full"
            >
              Complete Action
            </button>
          </div>
        )}
      </div>
    </div>
  )
}