import axios from "axios";
import React, { useEffect, useState } from "react";

const Cartitems = () => {

  const [cartData, setCartData] = useState([]);

  const fetchCart = async () => {
    let response = await axios.get(`http://localhost:4000/cartitems`);
    setCartData(response.data);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const deleteItem = async (id) => {
    let bool =confirm("Do you want to delete this item?");

    if (bool) {
      await axios.delete(`http://localhost:4000/cartitems/${id}`);
      fetchCart();
    }
  };

  const totalPrice = cartData.reduce((total, item) => {
    return total + Number(item.price);
  }, 0);

  return (
    <div className="cart-container">

      <h1>My Cart</h1>

   <table className="cart-table">

        <thead>
          <tr>
            <th>Sl No</th>
            <th>Image</th>
            <th>Title</th>
            <th>Price</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>

          {cartData.map((item, index) => (

            <tr key={item.id}>

              <td>{index + 1}</td>

              <td>
                <img
                  src={item.image}
                  alt={item.title}
                  width="80"
                />
              </td>

              <td>{item.title}</td>

              <td>₹{item.price}</td>

              <td>
                <button  className="delete-btn"
                onClick={() => deleteItem(item.id)}>
                  Delete
                </button>
              </td>

            </tr>

          ))}

        </tbody>

      </table>

   

    <div className="summary">


    <h2>Grand Total : ₹{totalPrice}</h2>

    <button className="order-btn">
        Place Order
    </button>
</div>

    </div>
  )
}

export default Cartitems;