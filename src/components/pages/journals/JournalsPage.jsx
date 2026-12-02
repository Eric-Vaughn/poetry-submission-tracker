const JournalsPage = () => {
    return (
        <main className="journals-page">
            <table className="journals-table">
                <tr className="journals-table-header-row">
                    <th className="journals-table-header">Journal</th>
                    <th className="journals-table-header">Times published</th>
                    <th className="journals-table-header">Status</th>
                    <th className="journals-table-header">Reading period</th>
                </tr>
                <tr className="journal-entry">
                    <td className="journal-entry-name">Mock Journal Name!</td>
                    <td className="journal-entry-times-published">1</td>
                    <td className="journal-entry-status">Pending</td>
                    <td className="journal-entry-reading-period">Sep 1 to Nov 30</td>
                </tr>
            </table>
        </main>
    );
};

export default JournalsPage;
