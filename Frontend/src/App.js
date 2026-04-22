import React, { useEffect, useState } from "react";
import Table from "./components/Table";
import Pagination from "./components/Pagination";
import Search from "./components/Search";
import DownloadCSV from "./components/DownloadCSV";
import './App.css';

function App() {
  const [songs, setSongs] = useState([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [title, setTitle] = useState("");
  const [sortKey, setSortKey] = useState(null);
  const [order, setOrder] = useState("asc");

  const limit = 10;

  const fetchSongs = async () => {
    const res = await fetch(
      `${process.env.REACT_APP_API_URL}/songs?search=${title}&page=${page}&limit=${limit}`
    );
    const data = await res.json();

    setSongs(data.data);
    setTotal(data.total);
  };

  useEffect(() => {
    fetchSongs();
  }, [page, title]);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Music Dashboard</h1>

      <Search
        onSearch={(value) => {
          setPage(1);
          setTitle(value);
        }}
      />

      <DownloadCSV data={songs} />
      
      <div className="tableContainer">
        <Table
          data={songs}
          sortKey={sortKey}
          order={order}
          setSortKey={setSortKey}
          setOrder={setOrder}
          fetchSongs={fetchSongs}
        />
      </div>

      <Pagination
        page={page}
        total={total}
        limit={limit}
        onPageChange={setPage}
      />
    </div>
  );
}

export default App;