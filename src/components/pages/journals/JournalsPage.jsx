import { useEffect, useState } from "react";
import "./journals.css";
import Button from "../../forms/input/Button";
import AddJournalForm from "./AddJournalForm";
import mockJournalsObject from "../../../mocks/JournalEntryMocks.json";
import JournalList from "./JournalList";

const mockListOfJournals = Object.values(mockJournalsObject);
let userCreatedJournals = [];

const JournalsPage = () => {
    const [openForm, setOpenForm] = useState(false);
    const [newJournal, setNewJournal] = useState(null);
    const [currentJournalId, setCurrentJournalId] = useState(mockListOfJournals.length); // NOTE: replace mock list with future data base's list

    useEffect(() => {
        if (newJournal !== null) {
            userCreatedJournals.push(newJournal);

            setNewJournal(null);
            setCurrentJournalId(currentJournalId + 1);
        }
    }, [newJournal]);

    const handleToggleForm = () => {
        setOpenForm((prevOpenForm) => !prevOpenForm);
    };

    return (
        <main>
            {openForm ? (
                <AddJournalForm
                    handleCloseForm={handleToggleForm}
                    makeNewJournal={setNewJournal}
                    currentJournalId={currentJournalId}
                />
            ) : (
                <Button
                    id="add-journal"
                    type="button"
                    text="Add"
                    handleClick={handleToggleForm}
                    classes="new-button add-journal-button"
                />
            )}

            <div className="journals-page">
                <table className="journals-table">
                    <thead>
                        <tr className="journals-table-header-row">
                            <th className="journals-table-header journal-name">
                                Journal
                            </th>
                            <th className="journals-table-header journal-times-published">
                                Times published
                            </th>
                            <th className="journals-table-header journal-status">
                                Status
                            </th>
                            <th className="journals-table-header journal-reading-period">
                                Reading period
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <JournalList journals={mockListOfJournals} />
                        {userCreatedJournals ? (
                            <JournalList journals={userCreatedJournals} />
                        ) : (
                            <></>
                        )}
                    </tbody>
                </table>
            </div>
        </main>
    );
};

export default JournalsPage;
