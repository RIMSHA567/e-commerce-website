// const BagSummary = ({ item }) => {
//   const convenienceFee = 99;
//   const discount = item.original_price - item.current_price;
//   const total = item.current_price + convenienceFee;

//   return (
//     <>
//       <div className="container mt-4">
//         <div className="card shadow">
//           <div className="card-header bg-primary text-white">
//             <h5 className="mb-0">Price Details</h5>
//           </div>

//           <ul className="list-group list-group-flush">
//             <li className="list-group-item d-flex justify-content-between">
//               <span>Original Price</span>
//               <span>₹{item.original_price}</span>
//             </li>
//             <li className="list-group-item d-flex justify-content-between text-success">
//               <span>Discount</span>
//               <span>- ₹{discount}</span>
//             </li>
//             <li className="list-group-item d-flex justify-content-between">
//               <span>Convenience Fee</span>
//               <span>₹{convenienceFee}</span>
//             </li>
//             <li className="list-group-item d-flex justify-content-between fw-bold">
//               <span>Total Amount</span>
//               <span>₹{total}</span>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </>
//   );
// };

// export default BagSummary;

import { useSelector } from "react-redux";

const BagSummary = () => {
  const bagItemIds = useSelector((state) => state.bag);
  const items = useSelector((state) => state.items);
  const finalItems = items.filter((item) => {
    const itemIndex = bagItemIds.indexOf(item.id);
    return itemIndex >= 0;
  });

  const CONVENIENCE_FEES = 99;
  let totalItem = bagItemIds.length;
  let totalMRP = 0;
  let totalDiscount = 0;

  finalItems.forEach((bagItem) => {
    totalMRP += bagItem.original_price;
    totalDiscount += bagItem.original_price - bagItem.current_price;
  });

  let finalPayment = totalMRP - totalDiscount + CONVENIENCE_FEES;

  return (
    <div className="container">
      <div className="bag-details-container">
        <div className="fw-bold">
          PRICE DETAILS &nbsp;&nbsp;&nbsp;&nbsp;({totalItem} Items )
        </div>
        <div className="price-item d-flex justify-content-between">
          <span className="price-item-tag">Total MRP</span>
          <span className="price-item-value float-right">₹{totalMRP}</span>
        </div>
        <div className="price-item d-flex justify-content-between">
          <span className="price-item-tag">Discount on MRP</span>
          <span className="price-item-value priceDetail-base-discount">
            -₹{totalDiscount}
          </span>
        </div>
        <div className="price-item d-flex justify-content-between">
          <span className="price-item-tag">Convenience Fee</span>
          <span className="price-item-value text-success">₹99</span>
        </div>
        <hr />
        <div className="price-footer d-flex justify-content-between">
          <span className="price-item-tag">Total Amount</span>
          <span className="price-item-value">₹{finalPayment}</span>
        </div>
      </div>
      <div class="d-grid gap-2 mt-3">
        <button class="btn btn-success" type="button">
          Place Order
        </button>
      </div>
    </div>
  );
};

export default BagSummary;
