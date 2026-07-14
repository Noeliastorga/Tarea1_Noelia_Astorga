import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import Destinos from "../pages/destinos/page";
import DestinoDetail from "../pages/destino/page";
import Planificar from "../pages/planificar/page";
import TripDetail from "../pages/planificar/detalle/page";
import Login from "../pages/login/page";
import Registro from "../pages/registro/page";
import Testimonios from "../pages/testimonios/page";
import ComoFunciona from "../pages/como-funciona/page";
import { AuthGuard } from "../components/feature/AuthGuard";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/destinos",
    element: <Destinos />,
  },
  {
    path: "/destino/:id",
    element: <DestinoDetail />,
  },
  {
    path: "/planificar",
    element: (
      <AuthGuard>
        <Planificar />
      </AuthGuard>
    ),
  },
  {
    path: "/planificar/:id",
    element: (
      <AuthGuard>
        <TripDetail />
      </AuthGuard>
    ),
  },
  {
    path: "/como-funciona",
    element: <ComoFunciona />,
  },
  {
    path: "/testimonios",
    element: <Testimonios />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/registro",
    element: <Registro />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;