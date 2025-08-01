const LoadingSpinner = () => {
  return (
    <div className="d-flex justify-content-center spinner py-5 my-5">
      <div
        className="spinner-border"
        role="status"
        style={{ width: "5rem", height: "5rem" }}
      >
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
