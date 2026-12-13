import CollectionForm from "./CollectionForm";

const NewCollectionForm = ({
    handleCloseForm,
    makeNewCollection,
    currCollectionId,
}) => {
    const handleSubmit = (collection) => {
        // TODO: Submit data to the back-end and save it

        collection.id = currCollectionId;
        makeNewCollection(collection);

        handleCloseForm();
    };
    return (
        <div className="add-form add-collection-form">
            <h2>Add a new Collection</h2>
            <CollectionForm
                handleSubmitLogic={handleSubmit}
                handleCloseForm={handleCloseForm}
                classes=""
            />
        </div>
    );
};

export default NewCollectionForm;
