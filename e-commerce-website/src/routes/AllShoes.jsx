import HomeItem from "../components/HomeItem";
import { useSelector } from "react-redux";

const AllShoes = () => {
  const items = useSelector((store) => store.items);

  return (
    <main className="mt-5">
      <div className="container mt-5 mb-5 d-flex ">
        <div className="row">
          {items.map((item) => (
            <HomeItem key={item.id} item={item} />
          ))}
        </div>
      </div>
    </main>
  );
};

export default AllShoes;
