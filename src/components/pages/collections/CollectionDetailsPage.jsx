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
        setCollectionList((prevCollections) =>
            prevCollections.map((collection) =>
                collection.id === updatedCollection.id
                    ? updatedCollection
                    : collection,
            ),
        );
    };

    return (
        <main>
            <div className="collection-detail-top-row">
                <h1>{collection.name}</h1>
                {openEditCollectionForm ? (
                    <></>
                ) : (
                    <div className="collection-detail-top-row-buttons">
                        <Button
                            id="collection-edit-info"
                            type="button"
                            text="Edit"
                            handleClick={handleToggleEditForm}
                            classes="default-button-styling detail-top-row-edit-button"
                        />
                    </div>
                )}
            </div>

            {openEditCollectionForm ? (
                <EditCollectionForm
                    handleUpdateCollection={handleUpdateCollection}
                    handleCLoseEditForm={handleToggleEditForm}
                    collection={collection}
                />
            ) : (
                <></>
            )}

            <p className="collection-detail-glance-info">
                {collection.numPoems} poems &bull; Sent to{" "}
                {collection.numSentTo} journals
            </p>

            <div className="collection-detail-poem-list">
                <h2>Poems</h2>
                <ul>
                    {collection.poems.map((poem, index) => (
                        <li key={`collection-${collection.id}-poem-${index}`}>
                            {poem}
                        </li>
                    ))}
                </ul>
            </div>
        </main>
    );
};

export default CollectionDetailsPage;
