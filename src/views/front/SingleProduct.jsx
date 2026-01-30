import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useOutletContext } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE;
const API_PATH = import.meta.env.VITE_API_PATH;

function SingleProduct() {
  // const location = useLocation();
  // const product = location.state?.productData;
  const { id } = useParams();
  const [product, setProduct] = useState();
  const { showToast } = useOutletContext();

  useEffect(() => {
    const handleView = async (id) => {
      try {
        const response = await axios.get(
          `${API_BASE}/api/${API_PATH}/product/${id}`,
        );
        setProduct(response.data.product);
      } catch (error) {
        console.log(error.response);
      }
    };
    handleView(id);
  }, [id]);

  const addCart = async (id, qty = 1) => {
    try {
      const data = {
        product_id: id,
        qty,
      };
      const response = await axios.post(`${API_BASE}/api/${API_PATH}/cart`, {
        data,
      });
      console.log(response.data);
      showToast("已加入購物車 🛒", "success");
    } catch (error) {
      console.log(error.response);
      showToast("加入購物車失敗 ❌", "danger");
    }
  };

  return !product ? (
    <div className="container mt-3">
      <p>找不到產品資料。</p>
    </div>
  ) : (
    <div className="container mt-3">
      <div className="card h-100" style={{ width: "25rem" }}>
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
          <p className="card-text text-start">
            <small className="text-body-secondary">單位：{product.unit}</small>
          </p>
          <button
            type="button"
            className="btn btn-primary mt-auto"
            onClick={() => addCart(product.id)}
          >
            加入購物車
          </button>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
