import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import TodoApp from "./components/TodoApp";

performance.mark("init");
console.log("inittt");
const root = ReactDOM.createRoot(document.getElementById("root")!);
root.render(
    <React.StrictMode>
        <TodoApp />
    </React.StrictMode>
);
