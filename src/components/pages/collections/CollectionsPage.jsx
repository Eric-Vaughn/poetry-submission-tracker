import { useEffect, useState } from "react";
import "./collections.css";
import Button from "../../forms/input/Button";
import NewCollectionForm from "./NewCollectionForm";
import CollectionList from "./CollectionList";

const CollectionsPage = ({ collectionList, setCollectionList }) => {
    const [openNewCollectionForm, setOpenNewCollectionForm] = useState(false);
    const [newCollection, setNewCollection] = useState(null);
    const [currCollectionId, setCurrCollectionId] = useState(
        collectionList.length,
    );

    useEffect(() => {
        if (newCollection !== null) {
            collectionList.push(newCollection);

            setNewCollection(null);
            setCurrCollectionId(currCollectionId + 1);
        }
    }, [newCollection]);

    const handleToggleForm = () => {
        setOpenNewCollectionForm((prevOpenForm) => !prevOpenForm);
    };

    return (
        <main>
            <div className="heading">
                <h1>Collections</h1>
            </div>
            <div className="collection-page-top-row">
                {openNewCollectionForm ? (
                    <></>
                ) : (
                    <Button
                        id="new-collection"
                        type="button"
                        text="+ New collection"
                        handleClick={handleToggleForm}
                        classes="new-button new-collection-top-row-button"
                    />
                )}
            </div>

            {openNewCollectionForm ? (
                <NewCollectionForm
                    handleCloseForm={handleToggleForm}
                    makeNewCollection={setNewCollection}
                    currCollectionId={currCollectionId}
                />
            ) : (
                <></>
            )}

            <CollectionList collections={collectionList} />
        </main>
    );
};

export default CollectionsPage;
