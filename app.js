import React from "react";
import ReactDOM from "react-dom/client";

const header=React.createElement("h1",{key:"h1"},"Hello from inner h1");
const header2=React.createElement("h2",{key:"h2"},"I am sibling of h1");
const  list=[header,header2]
const child=React.createElement("div",{key:"1",id:"child"},list);
const child2=React.createElement("div",{key:"2",id:"child2"},list);
const parent=React.createElement("div",{id:"parent"},[child,child2]);

const heading=React.createElement("h1",{id:"heading", xyz:"abc"}, "Hello World from React ,another file!");
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);

