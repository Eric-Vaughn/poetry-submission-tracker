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
                <tr className="journals-table-entry">
                    <td>Mock Journal Name!</td>
                    <td>1</td>
                    <td>Pending</td>
                    <td>Sep 1 to Nov 30</td>
                </tr>
            </table>
        </main>
    );
};

export default JournalsPage;
