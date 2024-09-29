import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Check images before you share them</h1>
      <p>A page for checking political images that may be fake or recycled.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Check with official sources for election information.</small></p>
    </main>
  );
}
