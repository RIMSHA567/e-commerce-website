import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className="container bg-white mb-5">
        {" "}
        <header className="d-flex flex-wrap align-items-center justify-content-center justify-content-md-between   border-bottom">
          {" "}
          {/* <a
              href="./images/1.jpg"
              className="d-inline-flex link-body-emphasis text-decoration-none"
            >
              {" "}
              <svg
                className="bi"
                width="40"
                height="32"
                role="img"
                aria-label="Bootstrap"
              >
                <use xlinkHref="#bootstrap"></use>
              </svg>{" "}
            </a>{" "} */}
          <div className="logo">
            <img src="./images/logo.jpg" alt="" style={{ width: "100%" }} />
          </div>{" "}
          <ul className="nav col-12 col-md-auto mb-2 justify-content-center mb-md-0">
            {" "}
            <li>
              <Link to="/" className="nav-link px-2 link-secondary">
                Home
              </Link>
            </li>{" "}
            <li>
              <a href="#" className="nav-link px-2">
                Features
              </a>
            </li>{" "}
            <li>
              <Link to="/bag" className="nav-link px-2">
                Pricing
              </Link>
            </li>{" "}
            <li>
              <a href="#" className="nav-link px-2">
                FAQs
              </a>
            </li>{" "}
            <li>
              <a href="#" className="nav-link px-2">
                About
              </a>
            </li>{" "}
          </ul>{" "}
          <div className="col-md-3 text-end">
            {" "}
            <button type="button" className="btn btn-outline-primary me-2">
              Login
            </button>{" "}
            <button type="button" className="btn btn-primary">
              Sign-up
            </button>{" "}
          </div>{" "}
        </header>{" "}
      </div>
    </>
  );
};

export default Header;
