import "./App.css";
import JournalsPage from "./components/pages/journals/JournalsPage";
import Sidebar from "./components/Sidebar";

function App() {
    return (
        <>
            <div className="app-page">
                <Sidebar />
                <JournalsPage />
            </div>
        </>
    );
}

export default App;
