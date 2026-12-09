import { useState } from "react";
import { useParams } from "react-router";
import EditCollectionForm from "./EditCollectionForm";
import Button from "../../forms/input/Button";

const CollectionDetailsPage = ({ collectionList, setCollectionList }) => {
    const [openEditCollectionForm, setOpenEditCollectionForm] = useState(false);

    const { id } = useParams();

    const collection = collectionList.find(
        (collection) => String(collection.id) === id,
    );

    if (!collection) {
        return (
            // TODO: Create an error page if there is no collection found
            <p>ERROR: Collection does not exist.</p>
        );
    }

    const handleToggleEditForm = () => {
        setOpenEditCollectionForm((prevOpenForm) => !prevOpenForm);
    };

    const handleUpdateCollection = (updatedCollection) => {
        setJournalList((prevCollections) =>
            prevCollections.map((collection) =>
                collection.id === updatedCollection.id
                    ? updatedJournal
                    : collection,
            ),
        );
    };

    return (
        <main>
            <h1>{collection.name}</h1>
            {openEditCollectionForm ? (
                <EditCollectionForm
                    handleUpdateCollection={handleUpdateCollection}
                    handleCLoseEditForm={handleCLoseEditForm}
                    collection={collection}
                />
            ) : (
                <>
                    <Button
                        id="collection-edit-info"
                        type="button"
                        text="Edit"
                        handleClick={handleToggleEditForm}
                        className="detail-top-row-button"
                    />
                </>
            )}
        </main>
    );
};

export default CollectionDetailsPage;
