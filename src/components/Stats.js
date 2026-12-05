function Stats({ itemsProp }) {
  // Calculate total number of items
  const numOfItems = itemsProp.length;

  // Calculate total number of packed items
  const numOfPackedItems =
    itemsProp.filter((item) => item.packed).length;

  // Calculate percentage of packed items
  const percentageOfPackedItems =
    numOfItems === 0
      ? 0
      : Math.round(
          (numOfPackedItems / numOfItems) * 100
        );

  return (
    <footer className="stats">
      <em>
        {numOfItems > 0 &&
        numOfPackedItems === numOfItems
          ? "You got everything! Ready to go"
          : `You have ${numOfItems} items in the list. You already packed ${numOfPackedItems} (${percentageOfPackedItems}%).`}
      </em>
    </footer>
  );
}

export default Stats;
