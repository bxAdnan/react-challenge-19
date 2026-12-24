import "./TagButtonStyle.css";

export default function TagButton({ title, children }) {
  return (
    <button type="button" className="tagButton">
      <span>{title}</span>
      {children}
    </button>
  );
}
