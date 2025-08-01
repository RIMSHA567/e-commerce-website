import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";
import { GrAddCircle } from "react-icons/gr";
import { AiFillDelete } from "react-icons/ai";

const HomeItem = ({ item }) => {
  const dispatch = useDispatch();
  const bagItems = useSelector((store) => store.bag);
  const elementFound = bagItems.indexOf(item.id) >= 0;

  const handleAddToBag = () => {
    dispatch(bagActions.addToBag(item.id));
  };

  const handleRemove = () => {
    dispatch(bagActions.removeFromBag(item.id));
  };

  return (
    <div className="col-6 col-sm-6 col-lg-4 py-2">
      {" "}
      <div className="card h-20 shadow-sm d-flex">
        <img
          src={item.image}
          className="card-img-top"
          alt={item.item_name}
          style={{ height: "200px" }}
        />

        <div className="card-body">
          <h6 className="text-muted mb-1">{item.company}</h6>

          <h5 className="card-title">{item.item_name}</h5>

          <div className="mb-2">
            <span className="badge bg-success me-2">₹{item.current_price}</span>
            <span className="text-muted text-decoration-line-through me-2">
              ₹{item.original_price}
            </span>
            <span className="badge bg-secondary">
              {item.discount_percentage}% off
            </span>
          </div>

          <p className="mb-2 text-muted">
            Return Period: {item.return_period} days
          </p>

          <p className="mb-2 text-muted">
            Delivery by: <strong>{item.delivery_date}</strong>
          </p>

          <div className="mb-3">
            <span className="badge bg-warning text-dark me-2">
              ⭐ {item.rating.stars}
            </span>
            <small className="text-muted">({item.rating.count} reviews)</small>
          </div>

          <div className="d-grid">
            {elementFound ? (
              <button
                type="button"
                className="btn btn-add-bag btn-danger"
                onClick={handleRemove}
              >
                <AiFillDelete /> Remove
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-add-bag btn-success"
                onClick={handleAddToBag}
              >
                <GrAddCircle /> Add to Bag
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
export default HomeItem;
