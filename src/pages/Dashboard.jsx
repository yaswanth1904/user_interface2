import React, { useState } from 'react'
import { useLocalProfiles } from '../hooks/useLocalProfiles'
import { useAsyncOperation } from '../hooks/useAsyncOperation'
import { useNotification } from '../components/NotificationToast'
import ProfileList from '../components/ProfileList'
import ProfileModal from '../components/ProfileModal'
import ConfirmActionDialog from '../components/ConfirmActionDialog'

const Dashboard = ({ devMode }) => {
  const { profiles, loading, addProfile, updateProfile, deleteProfile } = useLocalProfiles()
  const { loading: operationLoading, error: operationError, executeAsync } = useAsyncOperation()
  const { showSuccess, showError } = useNotification()
  
  const [modalOpen, setModalOpen] = useState(false)
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false)
  const [selectedProfile, setSelectedProfile] = useState(null)
  const [actionType, setActionType] = useState(null)

  const handleCreateProfile = () => {
    setSelectedProfile(null)
    setModalOpen(true)
  }

  const handleEditProfile = (profile) => {
    setSelectedProfile(profile)
    setModalOpen(true)
  }

  const handleDeleteProfile = (profile) => {
    setSelectedProfile(profile)
    setActionType('delete')
    setConfirmDialogOpen(true)
  }

  const handleSaveProfile = async (profileData) => {
    try {
      await executeAsync(async () => {
        const success = selectedProfile 
          ? updateProfile(selectedProfile.id, profileData)
          : addProfile(profileData)
        
        if (!success) {
          throw new Error('Failed to save profile')
        }
        
        showSuccess(selectedProfile ? 'Profile updated successfully!' : 'Profile created successfully!')
        setModalOpen(false)
        setSelectedProfile(null)
      }, devMode)
    } catch (error) {
      showError(error.message || 'Failed to save profile')
    }
  }

  const handleConfirmDelete = async () => {
    try {
      await executeAsync(async () => {
        const success = deleteProfile(selectedProfile.id)
        if (!success) {
          throw new Error('Failed to delete profile')
        }
        
        showSuccess('Profile deleted successfully!')
        setConfirmDialogOpen(false)
        setSelectedProfile(null)
        setActionType(null)
      }, devMode)
    } catch (error) {
      showError(error.message || 'Failed to delete profile')
    }
  }

  const handleCloseModal = () => {
    if (!operationLoading) {
      setModalOpen(false)
      setSelectedProfile(null)
    }
  }

  const handleCloseConfirmDialog = () => {
    if (!operationLoading) {
      setConfirmDialogOpen(false)
      setSelectedProfile(null)
      setActionType(null)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 font-poppins mb-2">
          User Profiles Management
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Manage user profiles with modern design and smooth interactions. 
          {devMode && (
            <span className="block mt-2 text-sm text-accent font-medium">
              🚧 Dev Mode: Random errors may occur
            </span>
          )}
        </p>
      </div>

      {/* Loading Overlay */}
      {operationLoading && (
        <div className="loading-overlay">
          <div className="flex items-center space-x-3 bg-white rounded-lg shadow-lg px-6 py-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
            <span className="text-gray-700 font-medium">Processing...</span>
          </div>
        </div>
      )}

      {/* Error Display */}
      {operationError && (
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-accent" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-accent">
                Error
              </h3>
              <div className="mt-1 text-sm text-accent/80">
                {operationError}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile List */}
      <ProfileList
        profiles={profiles}
        loading={loading}
        onEdit={handleEditProfile}
        onDelete={handleDeleteProfile}
        onCreate={handleCreateProfile}
      />

      {/* Profile Modal */}
      <ProfileModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        profile={selectedProfile}
        onSave={handleSaveProfile}
        loading={operationLoading}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmActionDialog
        isOpen={confirmDialogOpen}
        onClose={handleCloseConfirmDialog}
        onConfirm={handleConfirmDelete}
        title="Delete Profile"
        message={`Are you sure you want to delete ${selectedProfile?.name}? This action cannot be undone.`}
        confirmText="Delete Profile"
        cancelText="Cancel"
        loading={operationLoading}
        type="danger"
      />
    </div>
  )
}

export default Dashboard
