import { useState } from "react";
import "./journals.css";
import Button from "../../forms/input/Button";
import AddJournalForm from "./AddJournalForm";
import JournalEntryMock from "../../../mocks/JournalEntryMock";
import mockJournalsObject from "../../../mocks/JournalEntryMocks.json";
import Journal from "./Journal";

let listOfJournals = Object.values(mockJournalsObject);

const JournalsPage = () => {
    const [openForm, setOpenForm] = useState(false);

    const handleToggleForm = () => {
        setOpenForm((prevOpenForm) => !prevOpenForm);
    };

    const genAllJournals = (journals) => {
        return journals.map((journal) => (
            <Journal
                key={journal.id}
                id={journal.id}
                name={journal.name}
                timesPublished={journal.timesPublished}
                status={journal.status}
                readingPeriod={journal.readingPeriod}
            />
        ));
    };

    return (
        <main>
            {openForm ? (
                <AddJournalForm handleCloseForm={handleToggleForm} />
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
                    <tbody>{genAllJournals(listOfJournals)}</tbody>
                </table>
            </div>
        </main>
    );
};

export default JournalsPage;
