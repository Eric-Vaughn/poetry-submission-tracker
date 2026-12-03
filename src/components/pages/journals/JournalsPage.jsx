import "./journals.css";
import Button from "../../forms/input/Button";
import JournalEntryMock from "../../../mocks/JournalEntryMock";

const JournalsPage = () => {
    const handleAddButton = () => {
        // TODO: Open Add Journal form
    }

    return (
        <main>
            <Button
                id="add-journal"
                type="button"
                text="Add"
                onClick={handleAddButton}
                classes="new-button add-journal-button"
            />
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
                        <JournalEntryMock />
                        <JournalEntryMock />
                        <JournalEntryMock />
                    </tbody>
                </table>
            </div>
        </main>
    );
};

export default JournalsPage;
