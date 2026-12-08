const EditJournalForm = ({ handleCLoseEditForm, journal }) => {
    const handleSubmit = () => {
        // TODO: Handle submit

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
            <form className="edit-journal-form" onSubmit={handleSubmit}></form>
        </>
    );
};

export default EditJournalForm;
