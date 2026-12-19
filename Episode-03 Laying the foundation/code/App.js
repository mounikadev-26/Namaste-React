import React from "react";
import ReactDOM from "react-dom/client";

// 1. Create nested header elements using React.createElement()
const titleElement = React.createElement("div", { className: "title" }, [
  React.createElement("h1", { key: "h1" }, "Heading 1"),
  React.createElement("h2", { key: "h2" }, "Heading 2"),
  React.createElement("h3", { key: "h3" }, "Heading 3"),
]);

// 2. Create the same nested element using JSX

const titleJsx = (
  <div className="title">
    <h1>Heading 1</h1>
    <h2>Heading 2</h2>
    <h3>Heading 3</h3>
  </div>
);

// 3. Create a functional component using JSX

const TitleComponent = () => {
  return (
    <div className="title">
      <h1>Heading 1</h1>
      <h2>Heading 2</h2>
      <h3>Heading 3</h3>
    </div>
  );
};

// 4. Pass attributes into JSX tags

const AttributeExample = () => {
  return (
    <div className="title">
      <h1 className="heading" style={{ color: "blue" }}>
        Heading with attributes
      </h1>
    </div>
  );
};

// 5. Component Composition

const Header = () => {
  return (
    <div>
      <h1>Namaste React</h1>
      <TitleComponent />
    </div>
  );
};

// 6.different ways to use a component

const Head = () => {
  return (
    <div>
      <TitleComponent />
      <AttributeExample></AttributeExample>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Head />);
