import { useParams } from "react-router";
import { useState } from "react";
import Button from "../../forms/input/Button";
import EditJournalForm from "./EditJournalForm";

const JournalDetailsPage = ({ journalList }) => {
    const [openEditForm, setOpenEditForm] = useState(false);

    const { id } = useParams();

    const journal = journalList.find((journal) => String(journal.id) === id);

    if (!journal) {
        return (
            // TODO: Create an error page if there is no journal found
            <p>ERROR: Journal does not exist.</p>
        );
    }

    const handleVisitSiteButton = () => {
        window.open(journal.linkToSite, "_blank", "noopener,noreferrer");
    };

    const handleToggleEditForm = () => {
        setOpenEditForm((prevOpenForm) => !prevOpenForm);
    };

    // TODO: Handle editing a journal's info
    const handleEditInfo = () => {
        console.log("Testing Edit info button");
    };

    return (
        <main>
            <div className="detail-top-row-container">
                <h1>{journal.name}</h1>
                {openEditForm ? (
                    <EditJournalForm handleCLoseEditForm={handleToggleEditForm} journal={journal} />
                ) : (
                    <>
                        <Button
                            id="journal-vist-site"
                            type="button"
                            text="Vist site"
                            handleClick={handleVisitSiteButton}
                            className="detail-top-row-button"
                        />
                        <Button
                            id="journal-edit-info"
                            type="button"
                            text="Edit info"
                            handleClick={handleToggleEditForm}
                            className="detail-top-row-button"
                        />
                    </>
                )}
            </div>
        </main>
    );
};

export default JournalDetailsPage;
