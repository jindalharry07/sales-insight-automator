import { useState } from "react";

export default function Home() {
  const [file, setFile] = useState(null);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const upload = async () => {
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("email", email);

      const res = await fetch("http://localhost:5000/api/upload", {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      console.log("SERVER RESPONSE:", data);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div style={{ padding: 40 }}>
      <h1>Sales Insight Automator</h1>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <br />
      <br />

      <input
        placeholder="Recipient Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br />
      <br />

      <button onClick={upload}>Generate AI Summary</button>

      <p>{status}</p>
    </div>
  );
}
