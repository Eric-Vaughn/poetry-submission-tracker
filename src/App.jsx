import "./App.css";
import "./components/pages/homePage.css";
import "./components/pages/aboutPage.css";
import "./components/pages/journals/journals.css"
import "./components/pages/collections/collections.css"
import { Navigate, Route, Routes } from "react-router";
import { useState } from "react";
import JournalsPage from "./components/pages/journals/JournalsPage";
import Sidebar from "./components/Sidebar";
import JournalDetailsPage from "./components/pages/journals/JournalDetailsPage";
import CollectionsPage from "./components/pages/collections/CollectionsPage";
import mockJournalsList from "./mocks/JournalEntryMocks.json";
import mockCollectionsList from "./mocks/CollectionEntryMocks.json";
import CollectionDetailsPage from "./components/pages/collections/CollectionDetailsPage";
import HomePage from "./components/pages/HomePage";
import AboutPage from "./components/pages/AboutPage";

function App() {
    const [journalList, setJournalList] = useState(mockJournalsList);
    const [collectionList, setCollectionList] = useState(mockCollectionsList);

    return (
        <>
            <div className="app-page">
                <Sidebar />
                <Routes>
                    <Route 
                        path="/home"
                        element={<HomePage />}
                    />
                    <Route 
                    path="/about"
                    element={<AboutPage />}
                    />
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
                    <Route
                        path="/collections"
                        element={
                            <CollectionsPage
                                collectionList={collectionList}
                                setCollectionList={setCollectionList}
                            />
                        }
                    />
                    <Route
                        path="/collections/details/:id"
                        element={
                            <CollectionDetailsPage
                                collectionList={collectionList}
                                setCollectionList={setCollectionList}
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
