import "./App.css";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [searchText, setSearchText] = useState("");
  const [books, setBooks] = useState([]);

  function handleChange(event) {
    setSearchText(event.target.value);
  }

  useEffect(() => {
    if (searchText === "") {
      setBooks([]);
      return;
    }

    axios
      .get(`https://www.googleapis.com/books/v1/volumes?q=${searchText}`)
      .then((response) => {
        if (response.data.items) {
          setBooks(response.data.items);
        } else {
          setBooks([]);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }, [searchText]);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Find a Book</h1>

      <input
        type="text"
        placeholder="Search book..."
        value={searchText}
        onChange={handleChange}
      />

      <ul>
        {books.map((book, index) => (
          <li key={index}>
            {book.volumeInfo.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;