import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App.jsx"
import "./index.css"

// Make sure a <div id="root"> exists and wait until
// the DOM is ready before mounting React.
function bootstrap() {
  let container = document.getElementById("root")

  // If the element is missing (e.g. when previewing inside an iframe),
  // create it and append it to <body>.
  if (!container) {
    container = document.createElement("div")
    container.id = "root"
    document.body.appendChild(container)
  }

  ReactDOM.createRoot(container).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
}

// If the script runs before DOMContentLoaded, wait; otherwise start immediately.
if (document.readyState === "loading") {
  window.addEventListener("DOMContentLoaded", bootstrap, { once: true })
} else {
  bootstrap()
}
