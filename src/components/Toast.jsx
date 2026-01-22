export default function Toast({ show, message }) {
  return (
    <div className={`custom-toast ${show ? "show" : ""}`}>
      ✅ {message}
    </div>
  );
}
