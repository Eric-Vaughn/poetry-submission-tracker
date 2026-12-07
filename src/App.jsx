import { Navigate, Route, Routes } from "react-router";
import "./App.css";
import JournalsPage from "./components/pages/journals/JournalsPage";
import Sidebar from "./components/Sidebar";

function App() {
    return (
        <>
            <div className="app-page">
                <Sidebar />
                <Routes>
                    <Route path="/journals" element={<JournalsPage />} />

                    <Route path="*" element={<Navigate to="/home" />} />
                </Routes>
            </div>
        </>
    );
}

export default App;
