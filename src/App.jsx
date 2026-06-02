import Main from "./components/Main";
import Login from "./components/Login";
import Footer from "./components/Footer";
import Header from "./components/Header";
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import SignUp from "./pages/SignUp";
import ProtectedRoute from "./components/ProtectedRoute";
import MainApp from "./components/MainApp";
import MainView from "./components/MainView";
import SecondaryView from "./components/SecondaryView";

function App() {
  return (
    <div className="page">
      <div className="container">
        <Header />
        <Routes>
          <Route path="/signup" element={<SecondaryView />} />
          <Route path="/" element={<MainView />} />

          <Route
            path="/main"
            element={
              <ProtectedRoute>
                <MainApp />
              </ProtectedRoute>
            }
          ></Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
