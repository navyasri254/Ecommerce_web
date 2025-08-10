import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./products.css";

const Headphones = () => {
    const navigate = useNavigate(); 
    const [headphones, setHeadphones] = useState([]);

    const get_headphones = async () => {
        const { data } = await axios.get("http://localhost:8000/headphones");
        setHeadphones(data);
    };

    useEffect(() => {
        get_headphones();
    }, []);

    const detailed_product = (product) => {
        navigate("/detailed", { state: product }); 
    };

    return (
        <>
            <div className="parent">
                {headphones.map((headphone, index) => (
                    <div className="child" key={index} onClick={() => detailed_product(headphone)}>
                        <img src={headphone.pimg} />
                        <h2>{headphone.pname}</h2>
                        <h3>{headphone.pcost}</h3>
                    </div>
                ))}
            </div>
        </>
    );
};

export default Headphones;
