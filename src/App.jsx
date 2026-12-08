import { Navigate, Route, Routes } from "react-router";
import "./App.css";
import JournalsPage from "./components/pages/journals/JournalsPage";
import Sidebar from "./components/Sidebar";
import JournalDetailsPage from "./components/pages/journals/JournalDetailsPage";
import mockJournalsList from "./mocks/JournalEntryMocks.json";
import { useState } from "react";

function App() {
    const [journalList, setJournalList] = useState(mockJournalsList);

    return (
        <>
            <div className="app-page">
                <Sidebar />
                <Routes>
                    <Route
                        path="/journals"
                        element={<JournalsPage journalList={journalList} />}
                    />
                    <Route
                        path="/journals/details/:id"
                        element={
                            <JournalDetailsPage
                                journalList={journalList}
                                setJournalList={setJournalList}
                            />
                        }
                    />

                    <Route path="*" element={<Navigate to="/home" />} />
                </Routes>
            </div>
        </>
    );
}

export default App;
