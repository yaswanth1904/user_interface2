import React from 'react'
import { Edit, Trash2, Mail, Shield } from 'lucide-react'

const ProfileCard = ({ profile, onEdit, onDelete, loading = false }) => {
  const getRoleColor = (role) => {
    switch (role) {
      case 'Admin':
        return 'bg-red-100 text-red-800 border-red-200'
      case 'Manager':
        return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'User':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'Developer':
        return 'bg-purple-100 text-purple-800 border-purple-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  if (loading) {
    return (
      <div className="card p-6 animate-pulse">
        <div className="flex items-center space-x-4">
          <div className="skeleton h-12 w-12 rounded-full"></div>
          <div className="flex-1 space-y-2">
            <div className="skeleton h-4 w-1/3"></div>
            <div className="skeleton h-3 w-1/2"></div>
            <div className="skeleton h-3 w-1/4"></div>
          </div>
          <div className="flex space-x-2">
            <div className="skeleton h-8 w-16"></div>
            <div className="skeleton h-8 w-16"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card card-hover p-6 group">
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <img
            src={profile.avatar}
            alt={`${profile.name} avatar`}
            className="h-12 w-12 rounded-full object-cover ring-2 ring-gray-200 group-hover:ring-primary/20 transition-all duration-150"
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {profile.name}
            </h3>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getRoleColor(profile.role)}`}>
              <Shield className="h-3 w-3 mr-1" />
              {profile.role}
            </span>
          </div>
          
          <div className="flex items-center text-sm text-gray-500 mb-1">
            <Mail className="h-4 w-4 mr-2" />
            <span className="truncate">{profile.email}</span>
          </div>
          
          <p className="text-xs text-gray-400">
            Created: {new Date(profile.createdAt).toLocaleDateString()}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onEdit(profile)}
            className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-all duration-150 ease-in-out icon-hover"
            aria-label={`Edit ${profile.name}`}
          >
            <Edit className="h-4 w-4" />
          </button>
          
          <button
            onClick={() => onDelete(profile)}
            className="p-2 text-gray-400 hover:text-accent hover:bg-accent/10 rounded-lg transition-all duration-150 ease-in-out icon-hover"
            aria-label={`Delete ${profile.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProfileCard
