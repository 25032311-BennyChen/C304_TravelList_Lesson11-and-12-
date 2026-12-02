function Stats({itemsProp}) {
  //calculate the total number of items in the list 
  const numOfItems = itemsProp.length;

  //calculate the total number of items that I pack
  const numOfPackedItems = itemsProp.filter((item) => item.packed).length;

  //calculate the percentage of packed 
  const percentageOfPackedItems = Math.round((numOfPackedItems / numOfItems) * 100);

  return (
    <footer className="stats">
      <em>
        {
          percentageOfPackedItems === 100
            ? "You got everything! Ready to go ": `You have ${numOfItems} items in the list. You already packed ${numOfPackedItems} 
            (${percentageOfPackedItems}%).`
        }
      </em>
    </footer>
  );
}

export default Stats;
