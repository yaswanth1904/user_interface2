import React, { useState, useMemo } from 'react'
import { Search, Filter, Plus, Grid, List } from 'lucide-react'
import ProfileCard from './ProfileCard'
import LoadingSkeleton from './LoadingSkeleton'

const ProfileList = ({ profiles, loading, onEdit, onDelete, onCreate }) => {
  const [searchTerm, setSearchTerm] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [sortBy, setSortBy] = useState('name')

  // Debounced search
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
    }, 300)
    
    return () => clearTimeout(timer)
  }, [searchTerm])

  // Filter and sort profiles
  const filteredProfiles = useMemo(() => {
    let filtered = profiles.filter(profile => {
      const matchesSearch = profile.name.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
                          profile.email.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
      const matchesRole = roleFilter === 'all' || profile.role === roleFilter
      return matchesSearch && matchesRole
    })

    // Sort profiles
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'email':
          return a.email.localeCompare(b.email)
        case 'role':
          return a.role.localeCompare(b.role)
        case 'created':
          return new Date(b.createdAt) - new Date(a.createdAt)
        default:
          return 0
      }
    })

    return filtered
  }, [profiles, debouncedSearchTerm, roleFilter, sortBy])

  const roleOptions = [
    { value: 'all', label: 'All Roles' },
    { value: 'Admin', label: 'Admin' },
    { value: 'Manager', label: 'Manager' },
    { value: 'Developer', label: 'Developer' },
    { value: 'User', label: 'User' }
  ]

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex-1 max-w-lg">
            <div className="skeleton h-10 w-full rounded-lg"></div>
          </div>
          <div className="flex space-x-2">
            <div className="skeleton h-10 w-24 rounded-lg"></div>
            <div className="skeleton h-10 w-24 rounded-lg"></div>
            <div className="skeleton h-10 w-32 rounded-lg"></div>
          </div>
        </div>
        <LoadingSkeleton count={5} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
        <div className="flex-1 max-w-lg">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search profiles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field pl-10"
            />
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="input-field w-auto"
          >
            {roleOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="input-field w-auto"
          >
            <option value="name">Sort by Name</option>
            <option value="email">Sort by Email</option>
            <option value="role">Sort by Role</option>
            <option value="created">Sort by Created</option>
          </select>
          
          <div className="flex border border-gray-300 rounded-lg">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-700'} transition-colors duration-150`}
              aria-label="Grid view"
            >
              <Grid className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-primary text-white' : 'text-gray-500 hover:text-gray-700'} transition-colors duration-150`}
              aria-label="List view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
          
          <button
            onClick={onCreate}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Profile</span>
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {filteredProfiles.length} profile{filteredProfiles.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Profiles Grid/List */}
      {filteredProfiles.length === 0 ? (
        <div className="text-center py-12">
          <div className="mx-auto h-12 w-12 text-gray-400 mb-4">
            <Search className="h-12 w-12" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No profiles found</h3>
          <p className="text-gray-500 mb-4">
            {searchTerm || roleFilter !== 'all' 
              ? 'Try adjusting your search or filter criteria.'
              : 'Get started by creating your first profile.'
            }
          </p>
          {!searchTerm && roleFilter === 'all' && (
            <button
              onClick={onCreate}
              className="btn-primary"
            >
              Create Profile
            </button>
          )}
        </div>
      ) : (
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
          : 'space-y-4'
        }>
          {filteredProfiles.map(profile => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProfileList
