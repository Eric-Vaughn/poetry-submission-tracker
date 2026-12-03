import "./journals.css";
import JournalEntryMock from "../../../mocks/JournalEntryMock";

const JournalsPage = () => {
    return (
        <main>
            <div className="journals-page">
                <table className="journals-table">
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
                    <JournalEntryMock />
                    <JournalEntryMock />
                    <JournalEntryMock />
                </table>
            </div>
        </main>
    );
};

export default JournalsPage;
