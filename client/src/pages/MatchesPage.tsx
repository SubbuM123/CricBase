import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchBar, { Match, Series } from '../components/SearchBar';
import { useDataContext } from '../context/DataContext';

const MatchList: React.FC<{ matches: Match[] }> = ({ matches }) => {
  const navigate = useNavigate();
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center justify-between">
        Matches
        <div className="flex items-center">
          <button
            className="mr-3 px-3 py-2 rounded bg-blue-500 text-white font-semibold hover:bg-blue-600 transition"
            onClick={() => navigate('/format-chart')}
          >
            View Wins per Format
          </button>
          <button
            className="ml-4 px-4 py-2 rounded bg-green-600 text-white font-semibold hover:bg-green-700 transition"
            onClick={() => navigate('/add-new')}
          >
            + Add New
          </button>
        </div>
      </h2>
      <div className="grid gap-6">
        {matches.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500">
            No matches found.
          </div>
        ) : (
          matches.map((match) => (
            <button
              key={match.MatchID}
              className="text-left rounded-lg border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow w-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onClick={() => navigate(`/edit-match/${encodeURIComponent(match.MatchID)}`)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {match.Team1} vs {match.Team2}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600">
                    <span className="font-medium">Match ID:</span> {match.MatchID}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Date</p>
                      <p className="font-medium text-gray-900">{match.Date}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Venue</p>
                      <p className="font-medium text-gray-900">{match.Venue}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Format</p>
                      <p className="font-medium text-gray-900">{match.Format}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Result</p>
                      <p className="font-medium text-gray-900">{match.Result}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Player of the Match</p>
                      <p className="font-medium text-gray-900">{match.POTM}</p>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

const SeriesList: React.FC<{ series: Series[] }> = ({ series }) => {
  const navigate = useNavigate();
  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center justify-between">
        Series
        <button
          className="ml-4 px-4 py-2 rounded bg-green-600 text-white font-semibold hover:bg-green-700 transition"
          onClick={() => navigate('/add-new')}
        >
          + Add New
        </button>
      </h2>
      <div className="grid gap-6 md:grid-cols-2">
        {series.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center text-gray-500 md:col-span-2">
            No series found.
          </div>
        ) : (
          series.map((s) => (
            <button
              key={s.SeriesID}
              className="text-left rounded-lg border border-purple-200 bg-gradient-to-br from-purple-50 to-white p-6 shadow-sm hover:shadow-md transition-shadow w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
              onClick={() => navigate(`/edit-series/${encodeURIComponent(s.SeriesID)}`)}
            >
              <div>
                <h3 className="text-lg font-semibold text-purple-900">
                  {s.SeriesName}
                </h3>
                <p className="mt-1 text-sm text-purple-600">
                  {s.Team1} vs {s.Team2}
                </p>
                <div className="mt-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Year</span>
                    <span className="font-medium text-gray-900">{s.year}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Format</span>
                    <span className="font-medium text-gray-900">{s.Format}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Total Matches</span>
                    <span className="font-medium text-gray-900">{s.TotalMatches}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Score</span>
                    <span className="font-medium text-gray-900">{s.Score}</span>
                  </div>
                  <div className="flex justify-between border-t border-purple-200 pt-2">
                    <span className="text-gray-500">Result</span>
                    <span className="font-medium text-purple-900">{s.Result}</span>
                  </div>
                </div>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

const MatchesPage: React.FC = () => {
  const { matches, series } = useDataContext();
  const [filteredMatches, setFilteredMatches] = useState<Match[]>([]);
  const [filteredSeries, setFilteredSeries] = useState<Series[]>(series);
  const [isSearching, setIsSearching] = useState(false);

  React.useEffect(() => {
    // Only show first 5 matches and series by default (when not searching)
    if (!isSearching) {
      setFilteredMatches(matches.slice(0, 5));
      setFilteredSeries(series.slice(0, 5));
    }
  }, [matches, series, isSearching]);

  const handleSearch = (searchedMatches: Match[], searchedSeries: Series[], hasSearchTerm: boolean) => {
    console.log(`handleSearch called: hasSearchTerm=${hasSearchTerm}, matches=${searchedMatches.length}, series=${searchedSeries.length}`);
    setIsSearching(hasSearchTerm);
    if (hasSearchTerm) {
      // Show all filtered results when searching
      setFilteredMatches(searchedMatches);
      setFilteredSeries(searchedSeries);
    } else {
      // Show only 5 matches and series when search is cleared
      setFilteredMatches(matches.slice(0, 5));
      setFilteredSeries(series.slice(0, 5));
    }
  };

  return (
    <>
      <div className="overflow-hidden bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
            <div className="lg:pr-8 lg:pt-4">
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Matches & Series
              </h1>
              <h2 className="text-base font-semibold leading-7 text-indigo-600">
                Browse all matches and series data
              </h2>
            </div>

            <div>
              {/* Right column: reserved for additional content such as details, highlights, etc. */}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-12 lg:px-8">
          <SearchBar 
            matches={matches}
            series={series}
            onSearch={handleSearch} 
          />
          <div className="mt-10 py-10 sm:py-15">
            <MatchList matches={filteredMatches} />
            <SeriesList series={filteredSeries} />
          </div>
        </div>
      </div>
    </>
  );
};

export default MatchesPage;