import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import FormSurvei from "./pages/FormSurvei";
import Submission from "./pages/Submission";

const router = createBrowserRouter([
  {
    path: "/",
    element: <FormSurvei />,
  },
  {
    path: "/pages/Submission",
    element: <Submission />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
