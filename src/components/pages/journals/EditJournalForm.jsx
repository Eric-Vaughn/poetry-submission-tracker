import JournalForm from "./JournalForm";

const EditJournalForm = ({
    handleUpdateJournal,
    handleCLoseEditForm,
    journal,
}) => {
    const handleSubmit = (newJournal) => {
        handleUpdateJournal(newJournal);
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
