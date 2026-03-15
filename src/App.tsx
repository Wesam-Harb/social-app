import "./App.css";
import Login_Register from "./Login_Register";
import Main from "./Main";
import Profile from "./profile";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import PostDetail from "./postDetail";

function App() {
  return (
    <Router>
      <div className="App">
        {window.localStorage.getItem("token") !== null ? (
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/home" element={<Main />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/post/:postId" element={<PostDetail />} />
            <Route path="/profile/:userId" element={<Profile />} />
            <Route path="/AuthPanel" element={<Login_Register />} />
          </Routes>
        ) : (
          <Login_Register />
        )}
      </div>
    </Router>
  );
}

export default App;
