import { Provider } from "react-redux";
import { persist, store } from "./Store";
import { PersistGate } from "redux-persist/integration/react";
import { RouterProvider } from "react-router";
import router from "./Router";
import { useEffect } from "react";
import Calculator from "./Pages/Calculator";

export default function App() {
  return  <Calculator />
}
