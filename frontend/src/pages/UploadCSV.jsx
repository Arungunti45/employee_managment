import axios from "axios";

export default function UploadCSV() {
  const uploadCSV = async (e) => {
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    await axios.post("http://127.0.0.1:5000/upload-csv", formData);
    alert("Uploaded!");
  };

  return (
    <div>
      <h2>Upload Employees CSV</h2>
      <input type="file" onChange={uploadCSV} />
    </div>
  );
}