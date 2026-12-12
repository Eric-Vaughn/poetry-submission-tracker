import { useEffect, useState } from "react";
import "./journals.css";
import Button from "../../forms/input/Button";
import AddJournalForm from "./AddJournalForm";
import JournalList from "./JournalList";

const JournalsPage = ({ journalList }) => {
    const [openForm, setOpenForm] = useState(false);
    const [newJournal, setNewJournal] = useState(null);
    const [currentJournalId, setCurrentJournalId] = useState(
        journalList.length,
    ); // NOTE: replace mock list with future data base's list

    useEffect(() => {
        if (newJournal !== null) {
            journalList.push(newJournal);

            setNewJournal(null);
            setCurrentJournalId(currentJournalId + 1);
        }
    }, [newJournal]);

    const handleToggleForm = () => {
        setOpenForm((prevOpenForm) => !prevOpenForm);
    };

    return (
        <main>
            <div className="heading">
                <h1>Journals</h1>
            </div>
            <div className="search-bar-row">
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
                        text="+ Add"
                        handleClick={handleToggleForm}
                        classes="new-button add-journal-button"
                    />
                )}
            </div>

            <div className="journals-page">
                <table className="journals-table">
                    <thead>
                        <tr className="journals-table-header-row">
                            <th className="journals-table-header journal-header-name">
                                Journal
                            </th>
                            <th className="journals-table-header journal-header-times-published">
                                Times published
                            </th>
                            <th className="journals-table-header journal-header-status">
                                Status
                            </th>
                            <th className="journals-table-header journal-header-reading-period">
                                Reading period
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <JournalList journals={journalList} />
                    </tbody>
                </table>
            </div>
        </main>
    );
};

export default JournalsPage;
