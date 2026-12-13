import { useState } from 'react';
import styles from './SearchBar.module.css';

// The keys are the labels shown to the user; the values are what the
// Yelp API expects in its `sort_by` parameter.
const sortByOptions = {
  'Best Match': 'best_match',
  'Highest Rated': 'rating',
  'Most Reviewed': 'review_count',
};

function SearchBar({ onSearch }) {
  const [term, setTerm] = useState('');
  const [location, setLocation] = useState('');
  const [sortBy, setSortBy] = useState('best_match');

  function handleSubmit(event) {
    event.preventDefault();
    onSearch({ term, location, sort_by: sortBy });
  }

  return (
    <form className={styles.searchBar} onSubmit={handleSubmit}>
      <div className={styles.sortOptions}>
        {Object.entries(sortByOptions).map(([label, value]) => (
          <button
            key={value}
            type="button"
            className={value === sortBy ? styles.active : styles.sortButton}
            aria-pressed={value === sortBy}
            onClick={() => setSortBy(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.fields}>
        <input
          aria-label="Search businesses"
          placeholder="Search Businesses"
          value={term}
          onChange={(event) => setTerm(event.target.value)}
        />
        <input
          aria-label="Location"
          placeholder="Where?"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          required
        />
      </div>
      <button type="submit" className={styles.submit}>
        Let's Go
      </button>
    </form>
  );
}

export default SearchBar;
