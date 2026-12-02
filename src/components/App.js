import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./Packing List";
import Stats from "./Stats";

function App() {
  // Lift the state up to the parent App component
  const [items, setItems] = useState([]);

  function handleAddItems(item) {
    setItems((prevItems) => [...prevItems, item]);
  }

  function handleDeleteItem(id) {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
  }

  function handleUpdateItem(id){
    setItems((prevItems) => prevItems.map((item) => item.id === id ? {...item, packed: !item.packed} : item));
  }

  return (
    <div className="app">
      <Logo />
      <Form OnHandleItem={handleAddItems} />
      <PackingList itemProp={items} onDeleteItem={handleDeleteItem} onUpdateItem={handleUpdateItem} />
      <Stats itemsProp={items} />
    </div>
  );
}

export default App;
