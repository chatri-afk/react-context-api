import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UserContext } from "./contexts/UserContext";
import "./App.css";
import UserContextProvider from "./contexts/UserContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";

function App() {
  return (
    <div className="App">
      <UserContextProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/view/:id" element={<ViewProductPage />} />
          </Routes>
        </Router>
      </UserContextProvider>
    </div>
  );
}

export default App;
