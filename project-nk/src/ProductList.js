function ProductList({ products }) {
  return (
    <div>
      {products.map((product) => (
        <ProductList product={product} />
      ))}
    </div>
  );
}


export default ProductList;
