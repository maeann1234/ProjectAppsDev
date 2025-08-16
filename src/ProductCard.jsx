function ProductCard(props) {
  function handleClick() {
    console.log("Bought:", props.name);
  }

  return (
    <div className="card">
      <img src={props.image} alt={props.name} className="product-image" />
      <h2>{props.name}</h2>
      <p className="desc">{props.description}</p>
      <p className="price">₱ {props.price}</p>
      <button onClick={handleClick}>Buy Now</button>
    </div>
  );
}

export default ProductCard;
