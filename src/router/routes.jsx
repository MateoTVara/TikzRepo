import Homepage from "../pages/Homepage/Homepage";
import Editor from "../pages/Editor/Editor";
import App from "../App";

const routes = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <Homepage /> },
      { path: 'editor', element: <Editor /> }
    ],
  },
];

export default routes;