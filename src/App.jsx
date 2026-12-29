import ProductList from "./Components/ProductList"
import Layout from "./Components/Layout";
  const products = [
    { id: 1, name: "Laptop", price: 45000, image: "laptop.jpg" },
    { id: 2, name: "Mobile", price: 15000, image: "mobile.jpg" },
    { id: 3, name: "Headphones", price: 2000, image: "headphones.jpg" },
    { id: 4, name: "Keyboard", price: 1000, image: "keyboard.jpg" },
    { id: 5, name: "Mouse", price: 500, image: "mouse.jpg" },
    { id: 6, name: "Monitor", price: 12000, image: "monitor.jpg" }
  ];

function App() {

  return (
   <div>
    <Layout>
      <h1>Our Products</h1>

      {products.map((product) => (
        <ProductList
          key={product.id}
          image={product.image}
          name={product.name}
          price={product.price}
        />
      ))}
    </Layout>
   </div>
  )
}

export default App