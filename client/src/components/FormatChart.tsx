import React, {useState} from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const FormatChart: React.FC = () => {
  const [team1, setTeam1] = useState('India')
  const [team2, setTeam2] = useState('Australia')
  const [data, setData] = useState<Array<Record<string, any>>>([])
  const [error, setError] = useState<string>('')

  const fetchData = async () => {
    try {
      setError('')
      const res = await fetch(`http://localhost:5001/api/wins-per-format?team1=${encodeURIComponent(team1)}&team2=${encodeURIComponent(team2)}`)
      if (!res.ok) {
        setError(`Error: ${res.status}`)
        return
      }
      const json = await res.json()
      if (json.error) {
        setError(json.detail || json.error)
        return
      }
      const fi = json.format_info || {}
      // convert nested dict -> array
      const arr = Object.keys(fi).sort().map(fmt => ({ format: fmt, [team1]: fi[fmt][team1] || 0, [team2]: fi[fmt][team2] || 0 }))
      setData(arr)
    } catch (err) {
      setError(`Failed to fetch data: ${err}`)
    }
  }

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <input value={team1} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTeam1(e.target.value)} placeholder="Team 1" className="border p-2" />
        <input value={team2} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTeam2(e.target.value)} placeholder="Team 2" className="border p-2" />
        <button onClick={fetchData} className="bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600">Load</button>
      </div>

      {error && <div className="text-red-500 mb-4">{error}</div>}

      {data.length > 0 && (
        <div style={{ width: '100%', height: 400 }}>
          <ResponsiveContainer>
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="format" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey={team1} fill="#8884d8" />
              <Bar dataKey={team2} fill="#82ca9d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}

export default FormatChart
