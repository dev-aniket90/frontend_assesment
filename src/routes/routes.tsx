import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductsList from "../pages/products/productsList";
import MainLayout from "../pages/MainLayout";
import NotFound from "../pages/NotFound";
import ItemsList from "../pages/sendItems/ItemsList";

const routes = [
  {
    path: "/",
    Component: ProductsList,
  },
  {
    path: "/send-items",
    Component: ItemsList,
  },
  {
    path: "*",
    Component: NotFound,
  },
];

const Layout = () => [
  ...routes.map(({ path, Component }) => ({
    path,
    element: (
      <MainLayout>
        <Component />
      </MainLayout>
    ),
  })),
];

const AppRoutes = () => {
  const router = createBrowserRouter([...Layout()]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
