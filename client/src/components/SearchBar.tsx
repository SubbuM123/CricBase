import React, { useState } from 'react';

export interface Match {
  MatchID: string;
  Date: string;
  Team1: string;
  Team2: string;
  Format: string;
  Result: string;
  POTM: string;
  GroupID: string;
  Venue: string;
  SeriesID: string;
}

export interface Series {
  SeriesID: string;
  SeriesName: string;
  Team1: string;
  Team2: string;
  year: string;
  Result: string;
  Score: string;
  TotalMatches: string;
  Format: string;
}

interface SearchBarProps {
  matches: Match[];
  series: Series[];
  onSearch: (filteredMatches: Match[], filteredSeries: Series[], hasSearchTerm: boolean) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ matches, series, onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [matchCount, setMatchCount] = useState(0);
  const [seriesCount, setSeriesCount] = useState(0);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    
    if (!term.trim()) {
      // If search is empty, return all data with flag false
      setMatchCount(0);
      setSeriesCount(0);
      onSearch(matches, series, false);
      return;
    }

    const lowerTerm = term.toLowerCase();

    // Filter matches across multiple fields
    const filteredMatches = matches.filter((match) => {
      const safeString = (val: string) => (val || '').toLowerCase();
      return (
        safeString(match.MatchID).includes(lowerTerm) ||
        safeString(match.Team1).includes(lowerTerm) ||
        safeString(match.Team2).includes(lowerTerm) ||
        safeString(match.Venue).includes(lowerTerm) ||
        safeString(match.Format).includes(lowerTerm) ||
        safeString(match.POTM).includes(lowerTerm) ||
        safeString(match.Date).includes(lowerTerm) ||
        safeString(match.Result).includes(lowerTerm)
      );
    });

    // Filter series across multiple fields
    const filteredSeries = series.filter((s) => {
      const safeString = (val: string) => (val || '').toLowerCase();
      return (
        safeString(s.SeriesID).includes(lowerTerm) ||
        safeString(s.SeriesName).includes(lowerTerm) ||
        safeString(s.Team1).includes(lowerTerm) ||
        safeString(s.Team2).includes(lowerTerm) ||
        safeString(s.year).includes(lowerTerm) ||
        safeString(s.Format).includes(lowerTerm) ||
        safeString(s.Result).includes(lowerTerm) ||
        safeString(s.Score).includes(lowerTerm)
      );
    });

    console.log(`Search term: "${term}"`);
    console.log(`Total matches: ${matches.length}, Filtered: ${filteredMatches.length}`);
    console.log(`Total series: ${series.length}, Filtered: ${filteredSeries.length}`);

    setMatchCount(filteredMatches.length);
    setSeriesCount(filteredSeries.length);
    onSearch(filteredMatches, filteredSeries, true);
  };

  const totalResults = matchCount + seriesCount;

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch(searchTerm);
    }
  };

  return (
    <div className="w-full">
      <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
        Search Matches & Series
      </label>
      <input
        id="search"
        type="text"
        placeholder="Search by team, venue, format, player, series name, year..."
        value={searchTerm}
        onChange={(e) => handleSearch(e.target.value)}
        onKeyPress={handleKeyPress}
        className="block w-full px-4 py-2 rounded-md border border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 focus:ring-1 sm:text-sm"
      />
      {searchTerm && totalResults > 0 && (
        <p className="mt-2 text-sm text-gray-500">
          Found {totalResults} results ({matchCount} matches, {seriesCount} series)
        </p>
      )}
      {searchTerm && totalResults === 0 && (
        <p className="mt-2 text-sm text-gray-400">
          No matches or series found
        </p>
      )}
    </div>
  );
};

export default SearchBar;
