import { uploadCV } from "../services/api";
import { useState } from "react";

export default function UploadCV({

  setData,
  setLoading

}) {

  const [file, setFile] =
    useState(null);

  const handleUpload = async () => {

    if (!file) {

      alert("Please select CV");

      return;
    }

    console.log("SELECTED FILE:", file);

    setLoading(true);

    try {

      const res = await uploadCV(file);

      console.log("SERVER RESPONSE:", res.data);

      setData(res.data);

    } catch (err) {

      console.log("UPLOAD ERROR:", err);

    }

    setLoading(false);
  };

  return (

    <div className="upload-section">

      <h2>
        Upload CV 📄
      </h2>

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => {

          console.log(
            e.target.files[0]
          );

          setFile(
            e.target.files[0]
          );

        }}
      />

      <button onClick={handleUpload}>

        Analyze CV ⚡

      </button>

    </div>
  );
}