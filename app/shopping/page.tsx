import ProductDetails from "./product-details"; 

export default async function Home() {
        var res =await fetch("https://fakestoreapi.com/products");  
    var products =  await res.json();   
  return (
    <div>
      <h1>shopping Page</h1>
      <p>This is the shopping page.</p>
      <ProductDetails products={products} />  
    </div>
  );
}   