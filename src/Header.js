export default function Header() {
  return (
    <header
      style={{
        width: "100%",
        backgroundColor: "#111111",
        height: "130px",
        color: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        borderBottom: "5px solid #ff4d8d",
        boxShadow: "0px 6px 16px rgba(0, 0, 0, 0.25)",
      }}
    >
      <h1 style={{ margin: 0, fontSize: "28px", letterSpacing: "1px" }}>
        Adnan's React List Hub
      </h1>
    </header>
  );
}
