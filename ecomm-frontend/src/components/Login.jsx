import axios from "axios";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const uname = useRef(null);
  const upwd = useRef(null);
  const navigate = useNavigate();

  const login = async () => {
    const { data } = await axios.post("http://localhost:8000/login", {
      username: uname.current.value,
      password: upwd.current.value,
    });

    data === "Login Success" ? navigate("/dashboard") : navigate("/error");
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={(e) => e.preventDefault()}>
        <h2>Login</h2>

        <div className="form-group">
          <input
            type="text"
            id="username"
            name="username"
            ref={uname}
            placeholder="Enter your username"
            autoComplete="username"
            required
          />
        </div>

        <div className="form-group">
          <input
            type="password"
            id="password"
            name="password"
            ref={upwd}
            placeholder="Enter your password"
            autoComplete="current-password"
            required
          />
        </div>

        <button type="submit" onClick={login}>
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;











//import axios from "axios";
//import { useRef, useState } from "react";
//import { useNavigate } from "react-router-dom";
//import "./login.css"; // Add this line to use external styling

//const Login = () => {
//    const uname = useRef(null);
//    const upwd = useRef(null);
//    const navigate = useNavigate();

//    const [error, setError] = useState("");

//    const login = async () => {
//        const username = uname.current.value.trim();
  //      const password = upwd.current.value.trim();

//        if (!username || !password) {
//            setError("Both fields are required.");
//            return;
//        }

//        try {
//            let { data } = await axios.post("http://localhost:8000/login", {
//                username,
//                password
//            });
//            data === "Login Success" ? navigate("/dashboard") : navigate("/error");
//        } catch (err) {
//            setError("Something went wrong. Please try again.");
//        }
//    };

//    return (
//        <div className="login-container">
//            <form className="login-card" onSubmit={(e) => e.preventDefault()}>
//                <h2>Login</h2>
//                <input type="text" ref={uname} placeholder="Enter username" />
//                <input type="password" ref={upwd} placeholder="Enter password" />
//                {error && <p className="error">{error}</p>}
//                <button onClick={login}>Login</button>
//            </form>
//        </div>
//    );
//};

//export default Login;







//import axios from "axios";
//import { useRef } from "react";
//import { useNavigate } from "react-router-dom";
//const Login = ()=>{
  //  const uname = useRef(null);
    //const upwd = useRef(null);
   // const navigate = useNavigate();
    //const login = async ()=>{
      //  let {data} = await axios.post("http://localhost:8000/login", {"username": uname.current.value,"password":upwd.current.value});
      //  data =="Login Success" ? navigate("/dashboard") : navigate("/error");
    //}
    //return(
      //  <>
        //    <fieldset>
          //      <legend>LOGIN</legend>
            //    <input type="text" ref={uname} placeholder="enter user name"></input>
              //  <br></br><br></br>
                //<input type ="password" ref={upwd} placeholder = "enter password"></input>
               // <br></br><br></br>
                //<button onClick={login}>Login</button>
            //</fieldset>
        //</>
    //)
//}
//export default Login;