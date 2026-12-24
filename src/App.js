import Header from "./Header";
import Post from "./Post";
import SideMenu from "./SideMenu";

function App() {
  const posts = [
    {
      id: 1,
      postName: "List Rendering in React",
      category: "Lists",
      postBody:
        "Using Array.map() lets us render multiple components cleanly from a single data array.",
    },
    {
      id: 2,
      postName: "Why Keys Matter",
      category: "Performance",
      postBody:
        "Giving each mapped element a unique key helps React track which items changed or updated.",
    },
    {
      id: 3,
      postName: "Passing Children from Arrays",
      category: "Props",
      postBody:
        "Even JSX children can live inside array objects and be passed dynamically to TagButton.",
    },
  ];

  const myPostsList = posts.map((post) => (
    <Post
      key={post.id}
      title={post.postName}
      category={post.category}
      body={post.postBody}
    />
  ));

  return (
    <div
      className="App"
      style={{
        backgroundColor: "#f7f7f7",
        minHeight: "100vh",
        paddingBottom: "40px",
      }}
    >
      <Header />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "78%",
            maxWidth: "1120px",
            alignItems: "flex-start",
          }}
        >
          <div style={{ width: "68%" }}>{myPostsList}</div>

          <div style={{ width: "32%" }}>
            <SideMenu />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
