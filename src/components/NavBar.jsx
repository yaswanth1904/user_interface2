import React from 'react'
import { Users, Settings, RotateCcw } from 'lucide-react'

const NavBar = ({ devMode, setDevMode }) => {
  return (
    <nav className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-r from-primary to-secondary p-3 rounded-xl shadow-lg">
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 font-poppins">
                User Profiles Modern
              </h1>
              <p className="text-sm text-gray-500">
                Manage user profiles with style
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setDevMode(!devMode)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-150 ease-in-out ${
                devMode 
                  ? 'bg-accent text-white hover:bg-accent/90 shadow-lg' 
                  : 'bg-white/70 text-gray-700 hover:bg-white/90 shadow-md'
              }`}
              aria-label={devMode ? 'Disable dev mode' : 'Enable dev mode'}
            >
              <Settings className="h-4 w-4" />
              <span className="text-sm font-medium">
                {devMode ? 'Dev Mode ON' : 'Dev Mode'}
              </span>
            </button>
            
            <button
              onClick={() => {
                if (window.confirm('Reset all data to sample data?')) {
                  localStorage.setItem('userProfilesModern', JSON.stringify({
                    users: [
                      {
                        id: '1',
                        name: 'Alice Smith',
                        email: 'alice@example.com',
                        role: 'Admin',
                        avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiM0RjQ2RTUiLz4KPHN2ZyB4PSIxMCIgeT0iMTAiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjIiPgo8cGF0aCBkPSJNMjAgMjF2LTJhNCA0IDAgMCAwLTQtNEg4YTQgNCAwIDAgMC00IDR2MiIvPgo8Y2lyY2xlIGN4PSIxMiIgY3k9IjciIHI9IjQiLz4KPC9zdmc+Cjwvc3ZnPgo=',
                        createdAt: '2025-01-24T10:00:00Z'
                      }
                    ],
                    lastUpdated: new Date().toISOString()
                  }))
                  window.location.reload()
                }
              }}
              className="flex items-center space-x-2 px-4 py-2 bg-white/70 text-gray-700 rounded-xl hover:bg-white/90 shadow-md transition-all duration-150 ease-in-out"
              aria-label="Reset data to sample"
            >
              <RotateCcw className="h-4 w-4" />
              <span className="text-sm font-medium">Reset Data</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
