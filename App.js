import  React  from "react";
import  ReactDOM  from "react-dom/client";

const parent = React.createElement(
  "div",
  { id: "parent" },
 [ React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "I'm h1 tag"),
  
  ]),
 React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "I'm h1 tag"),
   
  ])],
);

const heading = React.createElement(
  "h1",
  {
    id: "heading",
    abc: "xyz",
  },
  "Hello World From React",
);
console.log(heading);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
