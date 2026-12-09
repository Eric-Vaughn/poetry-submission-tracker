import { useState } from "react";
import Button from "../../forms/input/Button";
import NewCollectionForm from "./NewCollectionForm";
import CollectionList from "./CollectionList";

const CollectionsPage = ({ collectionList, setCollectionList }) => {
    const [openNewCollectionForm, setOpenNewCollectionForm] = useState(false);
    const [currCollectionId, setCurrCollectionId] = useState(
        collectionList.length,
    );

    const handleToggleForm = () => {
        setOpenNewCollectionForm((prevOpenForm) => !prevOpenForm);
    };

    return (
        <main>
            {openNewCollectionForm ? (
                <NewCollectionForm />
            ) : (
                <Button
                    id="new-collection"
                    type="button"
                    text="New collection"
                    handleClick={handleToggleForm}
                    classes="new-button new-collection-top-row-button"
                />
            )}
            <CollectionList collections={collectionList} />
        </main>
    );
};

export default CollectionsPage;
