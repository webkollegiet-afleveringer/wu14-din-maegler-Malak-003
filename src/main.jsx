import ReactDOM from "react-dom/client"
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router"

import App from './App.jsx'
import "./style/main.sass"  


// Pages
import Home from './pages/home.jsx'
import HomesList from './pages/homesList.jsx'
import Details from './pages/details.jsx'
import Agents from './pages/agents.jsx'
import AgentDetails from './pages/agentDetails.jsx'
import Favorites from './pages/favorites.jsx'


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children:[
      { path: "/", element: <Home /> },
      { path: "/homes", element: <HomesList /> },
      { path: "/homes/:id", element: <Details /> },
      { path: "/agents", element: <Agents /> },
      {path: "/agent/:id", element: <AgentDetails />},
      {path: "/favorites", element: <Favorites />}

    ]
  },
]);


const root = document.getElementById("root")

ReactDOM.createRoot(root).render(
  <RouterProvider router={router} />,
)


