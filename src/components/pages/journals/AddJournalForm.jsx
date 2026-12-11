import JournalForm from "./JournalForm";

const AddJournalForm = ({
    handleCloseForm,
    makeNewJournal,
    currentJournalId,
}) => {
    const handleSubmit = (journal) => {
        // TODO: Submit data to the back-end and save it

        journal.id = currentJournalId;
        makeNewJournal(journal);

        handleCloseForm();
    };

    return (
        <div className="add-journal-form">
            <h2 className="add-journal-form-heading">Add a new Journal</h2>
            <JournalForm
                handleSubmitLogic={handleSubmit}
                handleCloseForm={handleCloseForm}
                classes=""
            />
        </div>
    );
};

export default AddJournalForm;
