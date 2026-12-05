const Journal = ({ id, name, timesPublished, status, readingPeriod }) => {
    const statusLowerCase = status.trim().toLowerCase();

    const capitalizedStatus =
        statusLowerCase.charAt(0).toUpperCase() + statusLowerCase.slice(1);

    return (
        <tr className="journal-entry" key={id}>
            <td className="journal-entry journal-name">{name}</td>
            <td className="journal-entry journal-times-published">
                {timesPublished}
            </td>
            <td className="journal-entry journal-status">
                {capitalizedStatus}
            </td>
            <td className="journal-entry journal-reading-period">
                {readingPeriod}
            </td>
        </tr>
    );
};

export default Journal;
