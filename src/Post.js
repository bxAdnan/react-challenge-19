export default function Post({ title, body, category = "React" }) {
  return (
    <article
      style={{
        padding: "20px",
        backgroundColor: "#ffffff",
        border: "2px solid #111111",
        borderRight: "8px solid #ff4d8d",
        borderRadius: "12px",
        margin: "20px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
        }}
      >
        <h2 style={{ color: "#111111", margin: 0 }}>{title}</h2>
        <span
          style={{
            backgroundColor: "#ffe3ee",
            color: "#111111",
            border: "1px solid #ff4d8d",
            borderRadius: "999px",
            padding: "4px 12px",
            fontSize: "12px",
            fontWeight: 700,
          }}
        >
          {category}
        </span>
      </div>
      <hr
        style={{
          border: "none",
          borderTop: "1px solid #ffd1e2",
          margin: "12px 0",
        }}
      />
      <p style={{ color: "#333333", margin: 0, lineHeight: "1.6" }}>{body}</p>
    </article>
  );
}
