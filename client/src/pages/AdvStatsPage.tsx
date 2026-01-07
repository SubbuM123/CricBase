import React, { useState } from 'react';

interface UpsetsData {
  Result: string;
  number_upsets: number;
}

interface IndiaWinPercentageData {
  GroupID: string;
  WinPercentage: number;
}

interface HomeFieldAdvantageData {
  TeamName: string;
  HomeFieldAdvantage: number;
}

interface NumAwardsData {
  Venue: string;
  TopPlayer: string;
  NumAwards: number;
}

const AdvStatsPage: React.FC = () => {
  const [upsetsData, setUpsetsData] = useState<UpsetsData[]>([]);
  const [indiaData, setIndiaData] = useState<IndiaWinPercentageData[]>([]);
  const [homeFieldData, setHomeFieldData] = useState<HomeFieldAdvantageData[]>([]);
  const [numAwardsData, setNumAwardsData] = useState<NumAwardsData[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeQuery, setActiveQuery] = useState<string>('');
  const [teamInput, setTeamInput] = useState<string>('');

  const handleButton1Click = async () => {
    setLoading(true);
    setActiveQuery('upsets');
    try {
      const res = await fetch('http://localhost:3007/api/series/adv-stats/upsets');
      if (!res.ok) throw new Error('Failed to fetch upsets data');
      const data = await res.json();
      setUpsetsData(data);
      setIndiaData([]);
      setHomeFieldData([]);
      setNumAwardsData([]);
    } catch (e) {
      console.error('Error fetching upsets data:', e);
      setUpsetsData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleButton2Click = async () => {
    setLoading(true);
    setActiveQuery('india');
    try {
      const res = await fetch('http://localhost:3007/api/series/adv-stats/india-win-percentage');
      if (!res.ok) throw new Error('Failed to fetch India win percentage data');
      const data = await res.json();
      setIndiaData(data);
      setUpsetsData([]);
      setHomeFieldData([]);
      setNumAwardsData([]);
    } catch (e) {
      console.error('Error fetching India win percentage data:', e);
      setIndiaData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleButton3Click = () => {
    setActiveQuery('homeFieldAdvantage');
  };

  const handleButton3Search = async () => {
    if (!teamInput.trim()) {
      alert('Please enter a home team name');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:3007/api/series/adv-stats/home-field-advantage?team=${encodeURIComponent(teamInput)}`);
      if (!res.ok) throw new Error('Failed to fetch home field advantage data');
      const data = await res.json();
      setHomeFieldData(data);
      setUpsetsData([]);
      setIndiaData([]);
      setNumAwardsData([]);
    } catch (e) {
      console.error('Error fetching home field advantage data:', e);
      setHomeFieldData([]);
    } finally {
      setLoading(false);
    }
  };

  const handleButton4Click = () => {
    setActiveQuery('numAwards');
  };

  const handleButton4Search = async () => {
    if (!teamInput.trim()) {
      alert('Please enter a home team name');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:3007/api/series/adv-stats/num-awards?team=${encodeURIComponent(teamInput)}`);
      if (!res.ok) throw new Error('Failed to fetch num awards data');
      const data = await res.json();
      setNumAwardsData(data);
      setUpsetsData([]);
      setIndiaData([]);
      setHomeFieldData([]);
    } catch (e) {
      console.error('Error fetching num awards data:', e);
      setNumAwardsData([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-12">
          Advanced Statistics
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <button 
            onClick={handleButton1Click}
            className="px-6 py-4 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-700 transition shadow-md"
          >
            Calculate Upsets
          </button>
          <button 
            onClick={handleButton2Click}
            className="px-6 py-4 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-700 transition shadow-md"
          >
            India's Win Percentage By Group
          </button>
          <button 
            onClick={handleButton3Click}
            className="px-6 py-4 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-700 transition shadow-md"
          >
            Home Field Advantage
          </button>
          <button
            onClick={handleButton4Click}
            className="px-6 py-4 rounded-lg bg-indigo-500 text-white font-semibold hover:bg-indigo-700 transition shadow-md"
          >
            Nunber of Awards by Venue
          </button>
        </div>

        {activeQuery === 'homeFieldAdvantage' && (
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <label className="block text-sm font-medium text-gray-700 mb-2">Enter Home Team Name:</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={teamInput}
                onChange={(e) => setTeamInput(e.target.value)}
                placeholder="e.g., India, Australia"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={handleButton3Search}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
              >
                Search
              </button>
            </div>
          </div>
        )}

        {activeQuery === 'numAwards' && (
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <label className="block text-sm font-medium text-gray-700 mb-2">Enter Home Team Name:</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={teamInput}
                onChange={(e) => setTeamInput(e.target.value)}
                placeholder="e.g., India, Australia"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                onClick={handleButton4Search}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
              >
                Search
              </button>
            </div>
          </div>
        )}

        {loading && <div className="text-center text-gray-500">Loading...</div>}

        {upsetsData.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Upsets Results</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Team</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Number of Upsets</th>
                  </tr>
                </thead>
                <tbody>
                  {upsetsData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">{row.Result}</td>
                      <td className="border border-gray-300 px-4 py-2">{row.number_upsets}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {indiaData.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">India's Win Percentage by Group</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Group ID</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Win Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {indiaData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">{row.GroupID}</td>
                      <td className="border border-gray-300 px-4 py-2">{(row.WinPercentage * 100).toFixed(2)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {homeFieldData.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Home Field Advantage</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Team Name</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Home Field Advantage</th>
                  </tr>
                </thead>
                <tbody>
                  {homeFieldData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">{row.TeamName}</td>
                      <td className="border border-gray-300 px-4 py-2">{(row.HomeFieldAdvantage * 100).toFixed(2)}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {numAwardsData.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Top Player by Venue (Player of the Match Awards)</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-gray-300">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Venue</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Top Player</th>
                    <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Number of Awards</th>
                  </tr>
                </thead>
                <tbody>
                  {numAwardsData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="border border-gray-300 px-4 py-2">{row.Venue}</td>
                      <td className="border border-gray-300 px-4 py-2">{row.TopPlayer}</td>
                      <td className="border border-gray-300 px-4 py-2">{row.NumAwards}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvStatsPage;
