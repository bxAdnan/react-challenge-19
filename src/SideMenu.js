import TagButton from "./TagButton";

export default function SideMenu() {
  const categories = [
    {
      uniqueId: 1,
      title: "الأكثر قراءة",
      c: (
        <div>
          <span>✦</span>
        </div>
      ),
    },
    {
      uniqueId: 2,
      title: "الأحدث",
      c: (
        <span
          style={{
            backgroundColor: "#111111",
            color: "#ff4d8d",
            borderRadius: "999px",
            padding: "2px 8px",
            fontSize: "11px",
          }}
        >
          New
        </span>
      ),
    },
    {
      uniqueId: 3,
      title: "مقالات مميزة",
      c: (
        <div>
          <span aria-hidden="true">◈</span>
        </div>
      ),
    },
    {
      uniqueId: 4,
      title: "شروحات React",
      c: null,
    },
  ];

  const categoriesList = categories.map((cat) => (
    <TagButton key={cat.uniqueId} title={cat.title}>
      {cat.c}
    </TagButton>
  ));

  return (
    <aside
      style={{
        margin: "20px",
        padding: "16px",
        backgroundColor: "#ffffff",
        border: "2px solid #111111",
        borderRadius: "12px",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.08)",
      }}
    >
      {categoriesList}
    </aside>
  );
}
