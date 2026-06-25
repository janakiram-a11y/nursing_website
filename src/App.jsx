import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import LoadingScreen from "./components/loader/LoadingScreen";
import routesConfig from "./routes/routesConfig";
import LayoutSwitcher from "./layouts/LayoutSwitcher";
import ScrollToReset from "./components/common/ScrollToReset";
import usePageTitle from "./hooks/usePageTitle";

import { CollegeProvider } from "./context/CollegeContext";

const App = () => {
  usePageTitle();

  return (
    <CollegeProvider>
      <Suspense fallback={<LoadingScreen />}>
        <ScrollToReset />
        <Routes>
          {/* RR6/7: `path="/*"` parent prevents nested routes from matching; Outlet must use `path="/"`. */}
          <Route path="/" element={<LayoutSwitcher />}>
            {routesConfig.map(({ path = "/", element }, index) => {
              const isIndex = path === "/" || path === "";
              const childPath = path.replace(/^\//, "");
              return (
                <Route
                  key={path || `route-${index}`}
                  {...(isIndex ? { index: true } : { path: childPath })}
                  element={element}
                />
              );
            })}
          </Route>
        </Routes>
      </Suspense>
    </CollegeProvider>
  );
};

export default App;
