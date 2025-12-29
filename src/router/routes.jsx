import Homepage from "../pages/homepage/Homepage";
import App from "../App";

const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Homepage /> },
    ],
  },
];

export default routes;