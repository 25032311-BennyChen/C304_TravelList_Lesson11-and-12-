function Item({
  itemProp,
  onDeleteItemProp,
  onUpdateItemProp
}) {
  return (
    <li>
      <input
        type="checkbox"
        checked={itemProp.packed}
        onChange={() => onUpdateItemProp(itemProp.id)}
      />

      <span
        style={
          itemProp.packed
            ? { textDecoration: "line-through" }
            : {}
        }
      >
        {itemProp.description} {itemProp.quantity}
      </span>

      <button
        onClick={() => onDeleteItemProp(itemProp.id)}
      >
        ❌
      </button>
    </li>
  );
}

export default Item;