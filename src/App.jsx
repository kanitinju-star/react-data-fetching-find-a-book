import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";
function App() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [status, setStatus] = useState("idle");
  async function searchBooks(query) {
    if (!query) {
      setBooks([]);
      setStatus("idle");
      return;
    }
    setStatus("loading");
    try {
      let response = await axios.get("https://www.googleapis.com/books/v1/volumes?q=" + query);
      setBooks(response.data.items || []);
      setStatus("success");
    } catch (error) {
      setStatus("error");
    }
  }
  useEffect(() => {
    const timeout = setTimeout(() => {
      searchBooks(search);
    }, 500);
    return () => clearTimeout(timeout);
  }, [search]);
  return <div className="App">
    <h1>Find a Book</h1>
    <input type="text" 
    placeholder="Search for a book"
    value={search} 
    onChange={(e) => setSearch(e.target.value)}
    />
    <div className="search-results">
    {status === "loading" ? (
      <p>Loading...</p>
    ) : status === "error" ? (
      <p>Error</p>
    ) : (
      <ul>
        {books.map((book) => (
          <li key={book.id}>{book.volumeInfo.title}</li>
        ))}
      </ul>
    )}
    </div>
  </div>;
}

export default App;
