import { useState } from "react";
import Button from "../../forms/input/Button";
import NewCollectionForm from "./NewCollectionForm";

const CollectionsPage = (collectionList, setCollectionList) => {
    const [openNewCollectionForm, setOpenNewCollectionForm] = useState(false);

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
        </main>
    );
};

export default CollectionsPage;
