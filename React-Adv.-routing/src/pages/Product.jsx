import { Outlet, Link } from "react-router-dom";

function Product() {
  return (
    <div>
      <h1>Products</h1>

      <nav>
        <Link to="men">Men</Link> |{" "}
        <Link to="women">Women</Link>
      </nav>

      <Outlet />  {/* Men / Women render here */}
    </div>
  );
}

export default Product;
