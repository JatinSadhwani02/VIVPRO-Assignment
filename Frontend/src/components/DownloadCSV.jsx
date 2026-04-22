import React from "react";

function DownloadCSV({ data }) {
  const download = () => {
    if (!data.length) return;

    const csv = [
      Object.keys(data[0]).join(","),
      ...data.map((row) => Object.values(row).join(","))
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "songs.csv";
    a.click();
  };

  return (
    <button onClick={download} style={{ marginBottom: "10px" }} className="pointerCursor">
      Download CSV
    </button>
  );
}

export default DownloadCSV;