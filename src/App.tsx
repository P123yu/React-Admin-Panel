import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LayoutProvider } from "./context/LayoutContext";
import { MainLayout } from "./layouts/MainLayout";
import { Dashboard } from "./pages/Dashboard";
import { FormPage } from "./pages/FormPage";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <LayoutProvider>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="profile" element={<Profile />} />
            <Route path="user-form" element={<FormPage />} />
            {/* Add placeholders for other routes */}
            <Route
              path="*"
              element={
                <div className="p-10 text-center">Page Under Construction</div>
              }
            />
          </Route>
        </Routes>
      </LayoutProvider>
    </BrowserRouter>
  );
}

export default App;
