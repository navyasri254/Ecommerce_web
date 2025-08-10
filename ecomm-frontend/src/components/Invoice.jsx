import { useCart } from '../context/CartContext';
import './Invoice.css';
import { useNavigate } from 'react-router-dom';

const Invoice = () => {
    const { cart, clearCart } = useCart(); // ✅ get clearCart too
    const total = cart.reduce((sum, item) => sum + item.pcost * item.quantity, 0);
    const navigate = useNavigate();

    const handlePayment = async () => {
        const options = {
            key: "rzp_live_0CAWJFt3q8oaUX", // Replace with your Razorpay Key ID
            amount: total * 100, // Amount in paisa
            currency: "INR",
            name: "ExcelR",
            description: "Product Purchase",
            image: "https://your-logo-url.com/logo.png", // Optional
            handler: function (response) {
                alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
                clearCart(); // ✅ clears cart after successful payment
                navigate("/dashboard");
            },
            prefill: {
                name: "ExcelR",
                email: "hr@email.com",
                contact: "9999999999"
            },
            theme: {
                color: "#3399cc"
            }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
    };

    return (
        <div className="invoice-page">
            <h2>Invoice</h2>
            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Subtotal</th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map((item, idx) => (
                        <tr key={idx}>
                            <td>{item.pname}</td>
                            <td>{item.quantity}</td>
                            <td>₹{item.pcost}</td>
                            <td>₹{item.pcost * item.quantity}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <h3>Total: ₹{total}</h3>
            <button className="pay-btn" onClick={handlePayment}>Pay Now</button>
        </div>
    );
};

export default Invoice;












// src/components/Invoice.jsx
//import { useCart } from '../context/CartContext';
//import './Invoice.css';
//import { useNavigate } from 'react-router-dom';
//const Invoice = () => {
  //  const { cart } = useCart();
    //const total = cart.reduce((sum, item) => sum + item.pcost * item.quantity, 0);

 //   const navigate = useNavigate();

   // const handlePayment = async () => {
   //     const options = {
     //       key: "rzp_live_0CAWJFt3q8oaUX", // Replace with your Razorpay Key ID
       //     amount: total * 100, // Amount in paisa
         //   currency: "INR",
           // name: "ExcelR",
//            description: "Product Purchase",
  //          image: "https://your-logo-url.com/logo.png", // Optional
    //        handler: function (response) {
      //          alert(`Payment Successful! Payment ID: ${response.razorpay_payment_id}`);
                // Optionally clear the cart or save order in DB here
//                navigate("/dashboard");
  //          },
    //        prefill: {
      //          name: "ExcelR",
        //        email: "hr@email.com",
          //      contact: "9999999999"
            //},
      //      theme: {
        //        color: "#3399cc"
          //  }
       // };

      //  const rzp = new window.Razorpay(options);
        //rzp.open();
 //   };

   // return (
     //   <div className="invoice-page">
       //     <h2>Invoice</h2>
         //   <table>
           //     <thead>
             //       <tr>
               //         <th>Product</th>
                 //       <th>Qty</th>
                   //     <th>Price</th>
                     //   <th>Subtotal</th>
   //                 </tr>
 //               </thead>
       //         <tbody>
     //               {cart.map((item, idx) => (
         //               <tr key={idx}>
           //                 <td>{item.pname}</td>
             //               <td>{item.quantity}</td>
               //             <td>₹{item.pcost}</td>
                 //           <td>₹{item.pcost * item.quantity}</td>
                   //     </tr>
    //                ))}
      //          </tbody>
        //    </table>
          //  <h3>Total: ₹{total}</h3>
            //<button className="pay-btn" onClick={handlePayment}>Pay Now</button>
//        </div>
  //  );
//};

//export default Invoice;
