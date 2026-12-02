const JournalsPage = () => {
    return (
        <main className="journals-page">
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
                <tr className="journal-entry">
                    <td className="journal-entry journal-name">
                        Mock Journal Name!
                    </td>
                    <td className="journal-entry journal-times-published">1</td>
                    <td className="journal-entry journal-status">Pending</td>
                    <td className="journal-entry journal-reading-period">
                        Sep 1 to Nov 30
                    </td>
                </tr>
            </table>
        </main>
    );
};

export default JournalsPage;
