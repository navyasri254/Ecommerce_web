import axios from "axios";
import { useState, useEffect } from "react";
import "./products.css";
import { useNavigate } from "react-router-dom";

const Laptops = () => {
  const navigate = useNavigate();
  const [laptops, setLaptops] = useState([]);

  const get_laptops = async () => {
    const { data } = await axios.get("http://localhost:8000/laptops");
    setLaptops(data);
  };

  useEffect(() => {
    get_laptops();
  }, []);

  const details_product = (product) => {
    navigate("/detailed", { state: product });
  };

  // ✅ Return block must be INSIDE the component function
  return (
    <>
      <div className="parent">
        {laptops.length === 0 ? (
          <div className="no-data">
            No laptops found. Please check your connection or try again later.
          </div>
        ) : (
          laptops.map((laptop, index) => {
            if (!laptop.pname || !laptop.pcost || !laptop.pimg) return null;
            return (
              <div
                className="child"
                onClick={() => details_product(laptop)}
                key={index}
              >
                <img src={laptop.pimg} alt={laptop.pname} />
                <h2>{laptop.pname}</h2>
                <h3>₹{laptop.pcost}</h3>
              </div>
            );
          })
        )}
      </div>
    </>
  );
};

export default Laptops;















//import axios from "axios";
//import { useState, useEffect } from "react";
//import "./products.css";
//import { useNavigate } from "react-router-dom";
//const Laptops = () => {

//    const navigate = useNavigate();

//    const [laptops, setLaptops] = useState([]);
//    const get_laptops = async () => {
//        const { data } = await axios.get("http://localhost:8000/laptops");
//        setLaptops(data);
//    };

//    useEffect(() => {
//        get_laptops();
//    }, []);

//    const details_product = (product) => {
//        navigate("/detailed" , {state:product});
//    };

//    return (
//        <>
//            <div className="parent">
//                {
//                    laptops.map((laptop, index) => {
//                        return (
//                            <div className="child" onClick={() => details_product(laptop)} key={index}>
//                                <img src={laptop.pimg} />
//                                <h2>{laptop.pname}</h2>
//                                <h3>{laptop.pcost}</h3>
//                            </div>
//                        );
//                    })
//                }
//            </div>
//        </>
//    );
//};

//export default Laptops;