
function Item({ itemProp }) {
    return (
        <li>
            <span
                style={
                    itemProp.packed
                        ? { textDecoration: "line-through" }
                        : {}
                }
            >
                {itemProp.description} {itemProp.quantity}
            </span>
        </li>
    );
}

export default Item;