

const ProductList = ({ image, name, price }) => {
  return (
     <div>
      <img src={image} alt={name} width="100" />
      <h3>{name}</h3>
      <p>Price: ₹{price}</p>
    </div>
  )
}
export default ProductList
