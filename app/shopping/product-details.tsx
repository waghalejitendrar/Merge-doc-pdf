'use client';

export default function ProductDetails(props: any) {
  return (
    <div className="p-4">
      <h1 className="text-error">Product Details Page</h1>
        <ul>
        {
        props.products.map((product: any) => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ul>
    </div>
  );
}   