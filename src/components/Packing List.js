import Item from "./Item";

function PackingList({ itemProp, onDeleteItem, onUpdateItem }) {
  return (
    <div className="list">
      <ul>
        {itemProp.map((item) => (
          <Item key={item.id} itemProp={item} onDeleteItemProp={onDeleteItem} onUpdateItemProp={onUpdateItem} />
        ))}
      </ul>
    </div>
  );
}

export default PackingList;
