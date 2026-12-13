import { useNavigate, useParams } from "react-router";
import { useState } from "react";
import Button from "../../forms/input/Button";
import EditJournalForm from "./EditJournalForm";

const JournalDetailsPage = ({ journalList, setJournalList }) => {
    const [openEditForm, setOpenEditForm] = useState(false);

    const { id } = useParams();

    const navigate = useNavigate();

    const journal = journalList.find((journal) => String(journal.id) === id);

    if (!journal) {
        return (
            // TODO: Create an error page if there is no journal found
            <p>ERROR: Journal does not exist.</p>
        );
    }

    const handleDeleteJournal = () => {
        setJournalList((prevJournals) =>
            prevJournals.filter((currJournal) => currJournal.id !== journal.id),
        );

        navigate("/journals", { replace: true });
    };

    const handleVisitSiteButton = () => {
        window.open(journal.linkToSite, "_blank", "noopener,noreferrer");
    };

    const handleToggleEditForm = () => {
        setOpenEditForm((prevOpenForm) => !prevOpenForm);
    };

    const handleUpdateJournal = (updatedJournal) => {
        setJournalList((prevJournals) =>
            prevJournals.map((journal) =>
                journal.id === updatedJournal.id ? updatedJournal : journal,
            ),
        );
    };

    return (
        <main>
            <div className="detail-top-row-container">
                <div className="detail-heading-and-buttons-container">
                    <div className="heading">
                        <h1>{journal.name}</h1>
                    </div>
                    {openEditForm ? (
                        <></>
                    ) : (
                        <div className="detail-top-row-button-container">
                            <Button
                                id="journal-delete"
                                type="button"
                                text="Delete"
                                handleClick={handleDeleteJournal}
                                classes="default-button-styling detail-top-row-button journal-delete-button"
                            />
                            <Button
                                id="journal-vist-site"
                                type="button"
                                text="Vist site"
                                handleClick={handleVisitSiteButton}
                                classes="default-button-styling detail-top-row-button"
                            />
                            <Button
                                id="journal-edit-info"
                                type="button"
                                text="Edit info"
                                handleClick={handleToggleEditForm}
                                classes="default-button-styling detail-top-row-button"
                            />
                        </div>
                    )}
                </div>

                {openEditForm ? (
                    <EditJournalForm
                        handleUpdateJournal={handleUpdateJournal}
                        handleCLoseEditForm={handleToggleEditForm}
                        journal={journal}
                    />
                ) : (
                    <></>
                )}

                <div className="detail-status-page-container">
                    {/* //TODO: convert below <p> into a <StatusTag /> element */}
                    <p
                        className={`detail-page-status-badge status-${journal.status}`}
                    >
                        {journal.status}
                    </p>
                </div>
            </div>

            <div className="journal-detail-info-block-container">
                <ul>
                    <li className="journal-detail-info-block">
                        <h2>Reading period</h2>
                        <p>{journal.readingPeriod}</p>
                    </li>

                    <li className="journal-detail-info-block">
                        <h2>Times published</h2>
                        <p>{journal.timesPublished}</p>
                    </li>
                </ul>

                <div className="journal-detail-notes-block">
                    <h2>Guidelines and notes</h2>
                    <p>{journal.notes}</p>
                </div>
            </div>
        </main>
    );
};

export default JournalDetailsPage;
