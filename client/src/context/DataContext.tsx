import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { Match, Series } from '../components/SearchBar';

interface DataContextType {
  matches: Match[];
  series: Series[];
  addMatch: (match: Match) => Promise<void>;
  editMatch: (id: string, updated: Partial<Match>) => Promise<void>;
  deleteMatch: (id: string) => Promise<void>;
  addSeries: (series: Series) => Promise<void>;
  editSeries: (id: string, updated: Partial<Series>) => Promise<void>;
  deleteSeries: (id: string) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const useDataContext = () => {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useDataContext must be used within DataProvider');
  return ctx;
};

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [series, setSeries] = useState<Series[]>([]);

  // Fetch data from API
  const fetchData = async () => {
    try {
      console.log('Fetching data from API...');
      const [matchesRes, seriesRes] = await Promise.all([
        fetch('http://localhost:3007/api/matches'),
        fetch('http://localhost:3007/api/series'),
      ]);

      if (!matchesRes.ok) throw new Error(`Failed to load matches: ${matchesRes.status}`);
      if (!seriesRes.ok) throw new Error(`Failed to load series: ${seriesRes.status}`);

      const [matchesData, seriesData] = await Promise.all([
        matchesRes.json(),
        seriesRes.json(),
      ]);

      console.log('Data fetched successfully:', matchesData.length, 'matches,', seriesData.length, 'series');
      setMatches(matchesData);
      setSeries(seriesData);
    } catch (e) {
      console.error('Error loading data from API', e);
    }
  };

  // Fetch data on mount
  useEffect(() => {
    fetchData();
    
    // Optional: Uncomment to enable periodic refresh every 30 seconds
    // const interval = setInterval(fetchData, 30000);
    // return () => clearInterval(interval);
  }, []);

  const addMatch = async (match: Match) => {
    try {
      console.log('Creating match:', match);
      const res = await fetch('http://localhost:3007/api/matches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(match),
      });
      if (!res.ok) throw new Error(`Failed to create match: ${res.status}`);
      const created = await res.json();
      console.log('Match created successfully:', created);
      // Refetch all data to ensure consistency
      await fetchData();
    } catch (e) {
      console.error('Error creating match', e);
      alert('Failed to create match: ' + (e as Error).message);
      throw e;
    }
  };

  const editMatch = async (id: string, updated: Partial<Match>) => {
    try {
      console.log('Updating match:', id, updated);
      const res = await fetch(`http://localhost:3007/api/matches/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Failed to update match: ${res.status} - ${errorText}`);
      }
      const saved = await res.json();
      console.log('Match updated successfully:', saved);
      // Refetch all data to ensure consistency
      await fetchData();
    } catch (e) {
      console.error('Error updating match', e);
      alert('Failed to update match: ' + (e as Error).message);
      throw e;
    }
  };

  const deleteMatch = async (id: string) => {
    try {
      console.log('Deleting match:', id);
      const res = await fetch(`http://localhost:3007/api/matches/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Failed to delete match: ${res.status} - ${errorText}`);
      }
      console.log('Match deleted successfully');
      // Refetch all data to ensure consistency
      await fetchData();
    } catch (e) {
      console.error('Error deleting match', e);
      alert('Failed to delete match: ' + (e as Error).message);
      throw e;
    }
  };

  const addSeries = async (s: Series) => {
    try {
      console.log('Creating series:', s);
      const res = await fetch('http://localhost:3007/api/series', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(s),
      });
      if (!res.ok) throw new Error(`Failed to create series: ${res.status}`);
      const created = await res.json();
      console.log('Series created successfully:', created);
      // Refetch all data to ensure consistency
      await fetchData();
    } catch (e) {
      console.error('Error creating series', e);
      alert('Failed to create series: ' + (e as Error).message);
      throw e;
    }
  };

  const editSeries = async (id: string, updated: Partial<Series>) => {
    try {
      console.log('Updating series:', id, updated);
      const res = await fetch(`http://localhost:3007/api/series/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Failed to update series: ${res.status} - ${errorText}`);
      }
      const saved = await res.json();
      console.log('Series updated successfully:', saved);
      // Refetch all data to ensure consistency
      await fetchData();
    } catch (e) {
      console.error('Error updating series', e);
      alert('Failed to update series: ' + (e as Error).message);
      throw e;
    }
  };

  const deleteSeries = async (id: string) => {
    try {
      console.log('Deleting series:', id);
      const res = await fetch(`http://localhost:3007/api/series/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (!res.ok) {
        const errorText = await res.text();
        throw new Error(`Failed to delete series: ${res.status} - ${errorText}`);
      }
      console.log('Series deleted successfully');
      // Refetch all data to ensure consistency
      await fetchData();
    } catch (e) {
      console.error('Error deleting series', e);
      alert('Failed to delete series: ' + (e as Error).message);
      throw e;
    }
  };

  return (
    <DataContext.Provider value={{ matches, series, addMatch, editMatch, deleteMatch, addSeries, editSeries, deleteSeries }}>
      {children}
    </DataContext.Provider>
  );
};
