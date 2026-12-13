import CollectionForm from "./CollectionForm";

const EditCollectionForm = ({
    handleUpdateCollection,
    handleCLoseEditForm,
    collection,
}) => {
    const handleSubmit = (newCollection) => {
        handleUpdateCollection(newCollection);
        handleCLoseEditForm();
    };

    return (
        <div className="edit-form edit-collection-form">
            <h2>
                Editing{" "}
                <span className="collection-edit-form-heading">
                    {collection.name}
                </span>{" "}
                info
            </h2>
            <CollectionForm
                incomingCollection={collection}
                handleSubmitLogic={handleSubmit}
                handleCloseForm={handleCLoseEditForm}
                classes=""
            />
        </div>
    );
};

export default EditCollectionForm;
