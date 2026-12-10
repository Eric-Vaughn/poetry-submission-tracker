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
        <>
            <h2>
                Editing{" "}
                <span className="collection-name-editing-heading">
                    {collection.name}
                </span>{" "}
                info
            </h2>
            <CollectionForm
                incomingCollection={collection}
                handleSubmitLogic={handleSubmit}
                handleCloseForm={handleCLoseEditForm}
                classes="edit-collection-form"
            />
        </>
    );
};

export default EditCollectionForm;
