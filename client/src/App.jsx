import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  // 1. ใช้ state เก็บรายการสินค้าที่โหลดจาก Server
  // 2. products คือข้อมูลปัจจุบัน ส่วน setProducts คือฟังก์ชันสำหรับเปลี่ยนข้อมูล
  // 3. ค่าเริ่มต้น [] หมายถึงเริ่มต้นด้วยรายการสินค้าที่ยังไม่มีข้อมูล
  const [products, setProducts] = useState([]);

  async function getProducts() {
    // 4. ส่ง GET Request ไปยัง Server เพื่อขอรายการสินค้า
    const response = await axios.get("http://localhost:4001/products");
    // 5. response.data คือข้อมูลที่ Server ส่งกลับมา
    // 6. data คือ array ของสินค้า จึงนำมาตั้งเป็นค่าของ state products
    setProducts(response.data.data);
  }

  async function deleteProduct(productId) {
    // 7. ส่ง DELETE Request ไปยัง Server ตาม id ของสินค้าที่ต้องการลบ
    await axios.delete(`http://localhost:4001/products/${productId}`);
    // 8. กรองสินค้าออกจาก state products ที่ฝั่งหน้าจอ
    // 9. สินค้ารายที่มี id เหมือน productId จะถูกนำออกจากรายการ
    setProducts((currentProducts) =>
      currentProducts.filter((product) => product.id !== productId)
    );
  }

  useEffect(() => {
    // 10. เรียก getProducts เมื่อ component โหลดครั้งแรก
    getProducts();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {/* 11. วนอ่านข้อมูลใน state products ทีละรายการ */}
        {products.map((product) => (
          // 12. product คือสินค้ารายการหนึ่งในแต่ละรอบของ map
          // 13. key ต้องเป็นค่าที่ไม่ซ้ำกันเพื่อให้ React ตรวจจับรายการได้ถูกต้อง
          <div className="product" key={product.id}>
            <div className="product-preview">
              <img
                src={product.image}
                alt={product.name}
                width="350"
                height="350"
              />
            </div>
            <div className="product-detail">
              {/* 15. แสดงชื่อ ราคา และคำอธิบายของสินค้ารายการนั้น */}
              <h1>Product name: {product.name}</h1>
              <h2>Product price: {product.price}</h2>
              <p>Product description: {product.description}</p>
            </div>

            <button
              className="delete-button"
              onClick={() => deleteProduct(product.id)}
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
