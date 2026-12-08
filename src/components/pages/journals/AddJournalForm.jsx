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
        <>
            <h2>Add a new Journal</h2>
            <JournalForm
                handleSubmitLogic={handleSubmit}
                handleCloseForm={handleCloseForm}
                classes=""
            />
        </>
    );
};

export default AddJournalForm;
