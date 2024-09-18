import React from "react";

import "react-toastify/dist/ReactToastify.css";
import MainRoutes from "./routers/MainRoutes";
import { LoadingProvider } from "./shared/LoadingProvider";
import LoadingModal from "./components/LoadingModal";

function App() {
  return (
    <LoadingProvider>
           <MainRoutes />
           <LoadingModal />
    </LoadingProvider>
  );
}

export default App;
