import routes from "@/configs/routes.js";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "@/components/common/layout.jsx";
import { useSelector } from "react-redux";

function App() {
  const isAuthenticated = useSelector((state) => state.auth.isAuthenticated);

  return (
    <Routes>
      {routes
        .filter((route) => {
          if (!route.protected) return true;
          return isAuthenticated;
        })
        .map((route) => (
          <Route
            key={route?.name}
            path={route?.path}
            element={
              <Layout>
                {route.component ? <route.component /> : route.element}
              </Layout>
            }
          />
        ))}
      {!isAuthenticated && (
        <Route path="*" element={<Navigate to="/login" replace />} />
      )}
    </Routes>
  );
}

export default App;
