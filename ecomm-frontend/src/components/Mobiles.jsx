import axios from "axios";
import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./products.css";
const Mobiles = ()=>{
    const navigate = useNavigate();
    const [mobiles,setMobiles] = useState([]);
    const get_mobiles = async ()=>{
        const {data} = await axios.get("http://localhost:8000/mobiles");
        setMobiles(data);
    }
    useEffect(()=>{
        get_mobiles();
    },[]);
    const Detailed_Product = (product)=>{
        navigate("/detailed",{state:product});
    }
    return(
        <>
           <div className="parent">
            {mobiles.map((mobile, index) => {
                console.log(mobile);
                return (
                    <div className="child" onClick={()=>Detailed_Product(mobile)}>
                        <img src={mobile.pimg} />
                        <h3>{mobile.pname}</h3>
                        <h3>{mobile.pcost}</h3>
                    </div>
                );
            })}
        </div> 
        </>
    );  
}
export default Mobiles;