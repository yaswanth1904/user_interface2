import { useState, useEffect, useCallback } from 'react'
import { getStoredData, saveData } from '../utils/localStorageHelper'

export const useLocalProfiles = () => {
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load profiles from localStorage
  const loadProfiles = useCallback(() => {
    try {
      setLoading(true)
      setError(null)
      const data = getStoredData()
      setProfiles(data.users || [])
    } catch (err) {
      setError('Failed to load profiles')
      console.error('Error loading profiles:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  // Save profiles to localStorage
  const saveProfiles = useCallback((newProfiles) => {
    try {
      const success = saveData({ users: newProfiles })
      if (success) {
        setProfiles(newProfiles)
        return true
      } else {
        setError('Failed to save profiles')
        return false
      }
    } catch (err) {
      setError('Failed to save profiles')
      console.error('Error saving profiles:', err)
      return false
    }
  }, [])

  // Add a new profile
  const addProfile = useCallback((profile) => {
    const newProfile = {
      ...profile,
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      createdAt: new Date().toISOString()
    }
    const newProfiles = [...profiles, newProfile]
    return saveProfiles(newProfiles)
  }, [profiles, saveProfiles])

  // Update an existing profile
  const updateProfile = useCallback((id, updates) => {
    const newProfiles = profiles.map(profile => 
      profile.id === id ? { ...profile, ...updates } : profile
    )
    return saveProfiles(newProfiles)
  }, [profiles, saveProfiles])

  // Delete a profile
  const deleteProfile = useCallback((id) => {
    const newProfiles = profiles.filter(profile => profile.id !== id)
    return saveProfiles(newProfiles)
  }, [profiles, saveProfiles])

  // Load profiles on mount
  useEffect(() => {
    loadProfiles()
  }, [loadProfiles])

  return {
    profiles,
    loading,
    error,
    addProfile,
    updateProfile,
    deleteProfile,
    refreshProfiles: loadProfiles
  }
}
