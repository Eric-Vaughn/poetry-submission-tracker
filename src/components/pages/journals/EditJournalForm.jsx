import JournalForm from "./JournalForm";

const EditJournalForm = ({ handleCLoseEditForm, journal }) => {
    const handleSubmit = (newJournal) => {
        journal = newJournal;
        handleCLoseEditForm();
    };

    return (
        <>
            <h2>
                Editing{" "}
                <span className="journal-name-editing-heading">
                    {journal.name}
                </span>{" "}
                info
            </h2>
            <JournalForm
                incomingJournal={journal}
                handleSubmitLogic={handleSubmit}
                handleCloseForm={handleCLoseEditForm}
                classes="edit-journal-form"
            />
        </>
    );
};

export default EditJournalForm;
