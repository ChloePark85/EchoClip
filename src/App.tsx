import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import AudioLibraryPage from "./pages/AudioLibraryPage";
import VideoLibraryPage from "./pages/VideoLibraryPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/dashboard"
        element={
          <Layout>
            <DashboardPage />
          </Layout>
        }
      />
      <Route
        path="/audios"
        element={
          <Layout>
            <AudioLibraryPage />
          </Layout>
        }
      />
      <Route
        path="/videos"
        element={
          <Layout>
            <VideoLibraryPage />
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
