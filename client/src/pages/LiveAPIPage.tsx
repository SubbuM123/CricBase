import React, { useState, useEffect } from 'react'

interface LiveMatch {
  description?: string;
  location?: string;
  current?: string;
  full_scoreboard?: string;
  credits?: string;
  status?: string;
  team_a?: string;
  team_a_score?: string;
  team_b?: string;
  team_b_score?: string;
  error?: string;
}

const LiveAPIPage: React.FC = () => {
  const [matchData, setMatchData] = useState<LiveMatch | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const fetchLiveMatches = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('http://localhost:5001/api/live-api')
      if (!res.ok) {
        setError(`Error: ${res.status}`)
        return
      }
      const data = await res.json()
      if (data.error) {
        setError(data.message || data.error)
        return
      }
      setMatchData(data)
    } catch (err) {
      setError(`Failed to fetch data: ${err}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLiveMatches()
    const interval = setInterval(fetchLiveMatches, 30000) // Refresh every 30 seconds
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <h1 className="text-3xl font-bold mb-4">Live Cricket Matches</h1>
      
      {loading && !matchData && <div className="text-center text-gray-500 py-8">Loading...</div>}
      
      {error && (
        <div className="bg-red-50 border-2 border-red-400 rounded-lg p-6 mb-4">
          <h3 className="text-lg font-bold text-red-800 mb-2">Error Loading Live Matches</h3>
          <p className="text-red-700">{error}</p>
          <p className="text-sm text-red-600 mt-3">If this error persists, NDTV Sports may be blocking requests or there may be no live matches at this time.</p>
          <button 
            onClick={fetchLiveMatches}
            className="mt-4 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition font-semibold"
            disabled={loading}
          >
            {loading ? 'Retrying...' : 'Try Again'}
          </button>
        </div>
      )}

      {matchData && !matchData.error && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Match Header */}
          <div className="mb-6 pb-6 border-b">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">{matchData.description}</h2>
            <div className="flex flex-col gap-2 text-sm text-gray-600">
              <p><span className="font-semibold">Status:</span> {matchData.status}</p>
              <p><span className="font-semibold">Location:</span> {matchData.location}</p>
              {matchData.current && <p><span className="font-semibold">Current:</span> {matchData.current}</p>}
            </div>
          </div>

          {/* Teams and Scores */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-indigo-50 rounded-lg p-4 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{matchData.team_a}</h3>
              <p className="text-3xl font-bold text-indigo-600">{matchData.team_a_score}</p>
            </div>
            <div className="bg-indigo-50 rounded-lg p-4 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{matchData.team_b}</h3>
              <p className="text-3xl font-bold text-indigo-600">{matchData.team_b_score}</p>
            </div>
          </div>

          {/* Links and Footer */}
          <div className="flex flex-col gap-3">
            {matchData.full_scoreboard && matchData.full_scoreboard !== 'N/A' && (
              <a 
                href={matchData.full_scoreboard} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700 text-center font-semibold transition"
              >
                View Full Scoreboard
              </a>
            )}
            <div className="text-sm text-gray-500 flex justify-between">
              <span>Data from: {matchData.credits}</span>
              <button 
                onClick={fetchLiveMatches}
                className="text-indigo-600 hover:text-indigo-700 font-semibold"
                disabled={loading}
              >
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LiveAPIPage
