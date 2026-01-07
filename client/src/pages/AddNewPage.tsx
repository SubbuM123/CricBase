import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDataContext } from '../context/DataContext';

const initialMatch = {
  MatchID: '', Date: '', Team1: '', Team2: '', Format: '', Result: '', POTM: '', GroupID: '', Venue: '', SeriesID: ''
};
const initialSeries = {
  SeriesID: '', SeriesName: '', Team1: '', Team2: '', year: '', Result: '', Score: '', TotalMatches: '', Format: ''
};

const AddNewPage: React.FC = () => {
  const navigate = useNavigate();
  const { addMatch, addSeries } = useDataContext();
  const [tab, setTab] = useState<'match' | 'series'>('match');
  const [match, setMatch] = useState(initialMatch);
  const [series, setSeries] = useState(initialSeries);

  const handleMatchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMatch({ ...match, [e.target.name]: e.target.value });
  };
  const handleSeriesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSeries({ ...series, [e.target.name]: e.target.value });
  };

  const handleAddMatch = async (e: React.FormEvent) => {
    e.preventDefault();
    await addMatch(match);
    navigate('/');
  };
  const handleAddSeries = async (e: React.FormEvent) => {
    e.preventDefault();
    await addSeries(series);
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">Add New Match or Series</h1>
      <div className="mb-6 flex gap-4">
        <button
          className={`px-4 py-2 rounded ${tab === 'match' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setTab('match')}
        >Add Match</button>
        <button
          className={`px-4 py-2 rounded ${tab === 'series' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setTab('series')}
        >Add Series</button>
      </div>
      {tab === 'match' ? (
        <form onSubmit={handleAddMatch} className="space-y-4">
          {Object.keys(initialMatch).map((key) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700">{key}</label>
              <input
                name={key}
                value={match[key as keyof typeof match]}
                onChange={handleMatchChange}
                className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                required
              />
            </div>
          ))}
          <button type="submit" className="mt-4 px-4 py-2 rounded bg-green-600 text-white font-semibold hover:bg-green-700 transition">Add Match</button>
        </form>
      ) : (
        <form onSubmit={handleAddSeries} className="space-y-4">
          {Object.keys(initialSeries).map((key) => (
            <div key={key}>
              <label className="block text-sm font-medium text-gray-700">{key}</label>
              <input
                name={key}
                value={series[key as keyof typeof series]}
                onChange={handleSeriesChange}
                className="mt-1 block w-full rounded border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                required
              />
            </div>
          ))}
          <button type="submit" className="mt-4 px-4 py-2 rounded bg-green-600 text-white font-semibold hover:bg-green-700 transition">Add Series</button>
        </form>
      )}
    </div>
  );
};

export default AddNewPage;
