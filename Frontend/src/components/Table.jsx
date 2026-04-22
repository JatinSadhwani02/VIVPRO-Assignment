import React from "react";
import Rating from "./rating";

function Table({ data, sortKey, order, setSortKey, setOrder, fetchSongs }) {

  const handleSort = (key) => {
    if (sortKey === key) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setOrder("asc");
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;

    if (typeof a[sortKey] === "number") {
      return order === "asc"
        ? a[sortKey] - b[sortKey]
        : b[sortKey] - a[sortKey];
    }

    return order === "asc"
      ? String(a[sortKey]).localeCompare(String(b[sortKey]))
      : String(b[sortKey]).localeCompare(String(a[sortKey]));
  });

  return (
    <table border="1" cellPadding="5">
      <thead>
        <tr>
          {data[0] &&
            Object.keys(data[0]).map((key) => (
              <th key={key} onClick={() => handleSort(key)}>
                <div className="tableHeader">
                  {key} {sortKey === key ? (order === "asc" ? "⬆️" : "⬇️") : "↕️"}
                </div>
              </th>
            ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row, i) => (
          <tr key={i}>
            {Object.entries(row).map(([key, val], j) => (
              <td key={j}>
                {key === "rating" ? (
                  <Rating
                    value={val}
                    index={row.index}
                    refresh={fetchSongs}
                  />
                ) : (
                  val
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;