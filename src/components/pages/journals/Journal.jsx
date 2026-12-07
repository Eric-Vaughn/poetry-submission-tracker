import "./journals.css";
import { Link } from "react-router";

const Journal = ({ id, name, timesPublished, status, readingPeriod }) => {
    const statusLowerCase = status.trim().toLowerCase();
    const capitalizedStatus =
        statusLowerCase.charAt(0).toUpperCase() + statusLowerCase.slice(1);

    return (
        <tr className="journal-entry">
            <td className="journal-entry journal-name">
                <Link to={`/journals/details/${id}`} className="journal-details-link">{name}</Link></td>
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
