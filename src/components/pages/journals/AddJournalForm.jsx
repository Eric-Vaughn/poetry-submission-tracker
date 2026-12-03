import { useState } from "react";

const defaultData = {
    journalName: "",
    timesPublished: 0,
    status: "",
    readingPeriod: "",
};

const errorMessages = {
    journalNameRequired: "Journal name is required.",
    statusRequired: "Status is required.",
    readingPeriodRequired: "Reading period is required.",
};

const AddJournalForm = ({ handleCloseForm }) => {
    const [data, setData] = useState({ ...defaultData });
    const [hasErrors, setHasErrors] = useState(false);

    const isStatusValid = () => {
        return (
            data.status.toLowerCase() === "open" &&
            data.status.toLowerCase() === "closed" &&
            data.status.toLowerCase() === "submitted"
        );
    };

    const isValid = () => {
        return (
            data.journalName.trim() !== "" &&
            Number(data.timesPublished) >= 0 &&
            isStatusValid() &&
            data.readingPeriod.trim() !== ""
        );
    };

    const handleSubmit = (domEvent) => {
        domEvent.preventDefault();
        if (!isValid()) {
            setHasErrors(true);
        } else {
            // TODO: Submit data to the back-end and save it
            handleCloseForm();
        }
    };
    
    return (
        <>
            <h3>Add a new Journal</h3>
            <form className="add-journal-form" onSubmit={handleSubmit}></form>
        </>
    );
};

export default AddJournalForm;
