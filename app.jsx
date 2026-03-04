import { useEffect, useState } from "react";
import Item from "./Item";

function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .then((response) => response.json())
      .then((result) => setData(result))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div>
      <h1>Item List</h1>
      {data.map((item) => (
        <Item key={item.id} title={item.title} body={item.body} />
      ))}
    </div>
  );
}

export default App;
