import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const getProducts = async () => {
      try {
        const response = await axios.get(
          `${API_BASE}/api/${API_PATH}/products`,
        );
        setProducts(response.data.products);
      } catch (error) {
        console.log(error.response);
      }
    };
    getProducts();
  }, []);

  const handleView = async (id) => {
    navigate(`/product/${id}`);
    // try {
    //   const response = await axios.get(
    //     `${API_BASE}/api/${API_PATH}/product/${id}`,
    //   );
    //   navigate(`/product/${id}`, {
    //     state: {
    //       productData: response.data.product,
    //     },
    //   });
    // } catch (error) {
    //   console.log(error.response);
    // }
  };

  return (
    <div className="container">
      <h2 className="my-5 text-center fw-bold">產品列表</h2>
      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-3 " key={product.id}>
            <div className="card h-100">
              <img
                src={product.imageUrl}
                className="card-img-top object-fit-cover mb-1"
                style={{ height: "250px" }}
                alt={product.title}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title mb-3 fw-bold">{product.title}</h5>
                <p className="card-text text-start">{product.description}</p>
                <p className="card-text text-start">價格：{product.price}元</p>
                <p className="card-text text-start ">
                  <small className="text-body-secondary">
                    單位：{product.unit}
                  </small>
                </p>
                <button
                  type="button"
                  className="btn btn-primary mt-auto"
                  onClick={() => handleView(product.id)}
                >
                  查看更多
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
