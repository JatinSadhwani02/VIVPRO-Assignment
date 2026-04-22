import React from "react";

function Pagination({ page, total, limit, onPageChange }) {
  const totalPages = Math.ceil(total / limit);

  if (totalPages === 0) return null;

  return (
    <div style={{ marginTop: "20px" }}>
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="pointerCursor"
      >
        Prev
      </button>

      {[...Array(totalPages)].map((_, i) => (
        <button
          key={i}
          onClick={() => onPageChange(i + 1)}
          style={{
            margin: "0 5px",
            fontWeight: page === i + 1 ? "bold" : "normal",
          }}
          className="pointerCursor"
        >
          {i + 1}
        </button>
      ))}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="pointerCursor"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;