import React from "react";
import ReactDOM from "react-dom/client";

const Header = () => {
  return (
    <div>
      <h1>Namaste React</h1>
    </div>
  );
};

const Head = () => {
  return (
    <div>
      <Header />
      <p>Episode - 03 </p>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Head />);
