import { ConfigProvider, theme } from "antd";
import { useEffect } from "react";
import "./App.css";
import AppRoutes from "./routes/routes";
import { useAppSelector } from "./store/store";

function App() {
  const mode = useAppSelector((state) => state.theme.mode);

  useEffect(() => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  const antdConfig = {
    theme: {
      algorithm: mode === "dark" ? theme.darkAlgorithm : theme.defaultAlgorithm,
      token: {
        colorPrimary: "#9747FF",
        fontFamily: "'Inter', system-ui, Avenir, Helvetica, Arial, sans-serif",
      },
    },
  };

  return (
    <ConfigProvider theme={antdConfig.theme}>
      <AppRoutes />
    </ConfigProvider>
  );
}

export default App;
