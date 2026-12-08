import { Navigate, Route, Routes } from "react-router";
import "./App.css";
import JournalsPage from "./components/pages/journals/JournalsPage";
import Sidebar from "./components/Sidebar";
import JournalDetailsPage from "./components/pages/journals/JournalDetailsPage";
import mockJournalsList from "./mocks/JournalEntryMocks.json";

function App() {
    const journalDataList = [].concat(mockJournalsList);

    return (
        <>
            <div className="app-page">
                <Sidebar />
                <Routes>
                    <Route
                        path="/journals"
                        element={<JournalsPage journalList={journalDataList} />}
                    />
                    <Route
                        path="/journals/details/:id"
                        element={
                            <JournalDetailsPage journalList={journalDataList} />
                        }
                    />

                    <Route path="*" element={<Navigate to="/home" />} />
                </Routes>
            </div>
        </>
    );
}

export default App;
