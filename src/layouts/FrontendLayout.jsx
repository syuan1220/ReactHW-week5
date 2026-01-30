import { Link, Outlet } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import * as bootstrap from "bootstrap";
import Toast from "../components/Toast";

function FrontendLayout() {
  const [toastMsg, setToastMsg] = useState("");
  const [toastType, setToastType] = useState("success");
  const toastRef = useRef(null);

  const showToast = (msg, type = "success") => {
    setToastMsg("");
    setTimeout(() => {
      setToastType(type);
      setToastMsg(msg);
    }, 50);
  };

  useEffect(() => {
    if (toastMsg && toastRef.current) {
      const toast = new bootstrap.Toast(toastRef.current, {
        delay: 2000,
      });
      toast.show();
    }
  }, [toastMsg]);
  return (
    <>
      <header>
        <ul className="nav bg-secondary mb-5 p-1 align-items-center justify-content-center fs-5">
          <li className="nav-item ">
            <Link className="nav-link text-white" to="/">
              首頁
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/product">
              產品列表
            </Link>
          </li>
          <li className="nav-item">
            <Link className="nav-link text-white" to="/cart">
              購物車
            </Link>
          </li>
        </ul>
      </header>
      <main>
        <Outlet context={{ showToast }} />
      </main>
      <footer>
        <div className="bg-secondary text-white text-center p-5 mt-5">
          <p className="mb-0">© 2026 六角學院. All rights reserved.</p>
        </div>
      </footer>

      <Toast
        ref={toastRef}
        toastMsg={toastMsg}
        toastType={toastType}
        onClose={() => setToastMsg("")}
      />
    </>
  );
}

export default FrontendLayout;
