import { useDispatch } from "react-redux";
import { bagActions } from "../store/bagSlice";

const BagItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleRemoveItem = () => {
    dispatch(bagActions.removeFromBag(item.id));
  };
  return (
    <>
      <div className="card mb-3" style={{ maxWidth: "700px" }}>
        <div className="row g-0">
          <div className="col-md-4">
            <img
              src={item.image}
              className="img-fluid rounded-start"
              alt={item.item_name}
              style={{ height: "100%" }}
            />
          </div>
          <div className="col-md-8">
            <div className="card-body">
              <h5 className="card-title text-primary">
                {item.company} - {item.item_name}
              </h5>
              <p className="card-text">
                <strong>Price:</strong> Rs. {item.current_price}{" "}
                <span className="text-muted text-decoration-line-through ms-2">
                  Rs. {item.original_price}
                </span>{" "}
                <span className="text-success">
                  ({item.discount_percentage}% OFF)
                </span>
              </p>
              <p className="card-text">
                <strong>Delivery Date:</strong> {item.delivery_date}
              </p>
              <p className="card-text">
                <strong>Return within:</strong> {item.return_period} days
              </p>
              <p className="card-text">
                <strong>Rating:</strong> ⭐ {item.rating.stars} (
                {item.rating.count} reviews)
              </p>
              <button className="btn btn-danger" onClick={handleRemoveItem}>
                Remove
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default BagItem;
