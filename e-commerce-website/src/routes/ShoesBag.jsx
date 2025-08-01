import BagItem from "../components/BagItem";
import BagSummary from "../components/BagSummary";
import { useSelector } from "react-redux";

const ShoesBag = () => {
  const bagItems = useSelector((state) => state.bag);
  const items = useSelector((state) => state.items);
  const finalItems = items.filter((item) => {
    const itemIndex = bagItems.indexOf(item.id);
    return itemIndex >= 0;
  });

  return (
    <main>
      <div className="bag-page">
        <div className="bag-items-container container">
          <div className="row">
            <div className="col-6">
              {finalItems.map((item) => (
                <BagItem item={item} />
              ))}
            </div>
            <div className="col-5">
              {" "}
              <BagSummary />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ShoesBag;
