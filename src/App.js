import './App.css';
import BusinessList from './components/BusinessList/BusinessList';
import SearchBar from './components/SearchBar/SearchBar';

// Simulated search: the Yelp API request will be added in a later part.
function searchYelp({ term, location, sort_by }) {
  console.log(`Searching Yelp with ${term}, ${location}, ${sort_by}`);
}

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Ravenous</h1>
      </header>
      <SearchBar onSearch={searchYelp} />
      <BusinessList />
    </div>
  );
}

export default App;
