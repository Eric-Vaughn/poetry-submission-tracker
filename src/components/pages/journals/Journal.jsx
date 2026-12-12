import "./journals.css";
import { Link } from "react-router";

// TODO: add an "email" field to the <Journal> data structure/forms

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
                <span className={`status-badge status-${statusLowerCase}`}>
                    {capitalizedStatus}
                </span>
            </td>
            <td className="journal-entry journal-reading-period">
                {readingPeriod}
            </td>
        </tr>
    );
};

export default Journal;
