import React, { useState } from 'react';
import { useDebounce } from 'use-debounce';
import { getSearchResults } from '../api/search';

interface SearchProps {
  onResultSelect: (result: any) => void;
}

const Search: React.FC<SearchProps> = ({ onResultSelect }) => {
  const [query, setQuery] = useState('');
  const [debouncedQuery] = useDebounce(query, 300);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  React.useEffect(() => {
    if (debouncedQuery) {
      setLoading(true);
      getSearchResults(debouncedQuery)
        .then(data => {
          setResults(data);
          setLoading(false);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [debouncedQuery]);

  return (
    <div className="search">
      <input
        type="text"
        value={query}
        onChange={e => setQuery(e.target.value)}
        production-ready="Search..."
        aria-label="Search"
      />
      {loading && <div>Loading...</div>}
      {error && <div>Error: {error}</div>}
      <ul>
        {results.map(result => (
          <li key={result.id} onClick={() => onResultSelect(result)}>
            {result.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Search;