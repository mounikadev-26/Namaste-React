import React from "react";
import ReactDOM from "react-dom/client";
const parent = React.createElement(
  "div",
  { id: "parent" },

  React.createElement("div", { id: "child-1" }, [
    React.createElement("h1", {}, "H1 tag"),
    React.createElement("h2", {}, "H2 tag"),
    React.createElement("h3", {}, "H3 tag"),
  ]),

  React.createElement("div", { id: "child-2" }, [
    React.createElement("h1", {}, "H1 tag"),
    React.createElement("h2", {}, "H2 tag"),
    React.createElement("h3", {}, "H3 tag"),
  ]),
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
