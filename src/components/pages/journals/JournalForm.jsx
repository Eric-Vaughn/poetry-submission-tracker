import { useRef, useState } from "react";
import FormItem from "../../forms/FormItem";
import Input from "../../forms/input/Input";
import InputErrorMessage from "../../forms/input/InputErrorMessage";
import Button from "../../forms/input/Button";
import Select from "../../forms/input/Select";

const JournalForm = ({
    incomingJournal = null,
    handleSubmitLogic,
    handleCloseForm,
    classes,
}) => {
    const defaultData = {
        id: null,
        name: "",
        timesPublished: 0,
        status: "",
        readingPeriod: "",
        notes: "",
        linkToSite: "",
    };

    const errorMessages = {
        journalNameRequired: "Journal name is required.",
        statusRequired:
            'Status must be one of the following: "Open, Closed, or Submitted".',
        readingPeriodRequired: "Reading period is required.",
        timesPublishedNonnegative:
            "Times published cannot be a negative number.",
        linkToSiteRequired: "Please provide a link to the journal's website.",
    };

    const statusOptions = [
        {value: "open", text: "Open"},
        {value: "closed", text: "Closed"},
        {value: "submitted", text: "Submitted"}
    ];

    const initialData = incomingJournal ? incomingJournal : defaultData;

    const [data, setData] = useState({ ...initialData });
    const [hasErrors, setHasErrors] = useState(false);

    const inputRef = useRef(null);

    const isStatusValid = () => {
        return (
            data.status.toLowerCase() === "open" ||
            data.status.toLowerCase() === "closed" ||
            data.status.toLowerCase() === "submitted"
        );
    };

    // Ensure the link is an http / https link
    const isLinkToSiteValid = () => {
        try {
            const url = new URL(data.linkToSite); // Can throw a TypeError --> try...catch block
            return url.protocol === "http:" || url.protocol === "https:";
        } catch {
            data.linkToSite = ""; // Empty the field
            return false;
        }
    };

    const isValid = (payload) => {
        return (
            payload.name.trim() !== "" &&
            Number.isFinite(payload.timesPublished) &&
            payload.timesPublished >= 0 &&
            isStatusValid() &&
            payload.readingPeriod.trim() !== "" &&
            isLinkToSiteValid()
        );
    };

    const handleSubmit = (domEvent) => {
        domEvent.preventDefault();

        // <input> makes everything a string,
        // so we need to make our numbers into numbers again
        const payload = {
            ...data,
            timesPublished: Number(data.timesPublished),
        };

        isValid(payload) ? handleSubmitLogic(payload) : setHasErrors(true);
    };

    const handleCancelForm = () => {
        if (incomingJournal) setData(incomingJournal);
        handleCloseForm();
    };

    const handleFormDataChange = (domEvent) => {
        const { id, value } = domEvent.target;
        setData((prevData) => ({
            ...prevData,
            [id]: value,
        }));
    };

    return (
        <form className={`journal-form ${classes}`} onSubmit={handleSubmit}>
            <FormItem classes="journal-form-item journal-form-name">
                <Input
                    id="name"
                    text="Journal Name"
                    value={data.name}
                    ref={inputRef}
                    required={true}
                    handleChange={handleFormDataChange}
                />
                <InputErrorMessage
                    hasError={hasErrors && data.name === ""}
                    message={errorMessages["journalNameRequired"]}
                />
            </FormItem>

            <FormItem classes="journal-form-item journal-form-times-published">
                <Input
                    id="timesPublished"
                    text="Times Published"
                    value={data.timesPublished}
                    handleChange={handleFormDataChange}
                />
                <InputErrorMessage
                    hasError={hasErrors && !(data.timesPublished >= 0)}
                    message={errorMessages["timesPublishedNonnegative"]}
                />
            </FormItem>

            <FormItem classes="journal-form-item journal-form-status">
                <Select
                    id="status"
                    text="Status"
                    value={data.status}
                    placeholder="-- Select a status --"
                    required={true}
                    handleChange={handleFormDataChange}
                    optionList={statusOptions}
                />
                <InputErrorMessage
                    hasError={hasErrors && !isStatusValid()}
                    message={errorMessages["statusRequired"]}
                />
            </FormItem>

            {/* // TODO: Convert reading period into a calander-range input */}
            <FormItem classes="journal-form-item journal-form-reading-period">
                <Input
                    id="readingPeriod"
                    text="Reading Period"
                    value={data.readingPeriod}
                    required={true}
                    handleChange={handleFormDataChange}
                />
                <InputErrorMessage
                    hasError={hasErrors && data.readingPeriod === ""}
                    message={errorMessages["readingPeriodRequired"]}
                />
            </FormItem>

            <FormItem classes="journal-form-item journal-form-notes">
                <Input
                    id="notes"
                    text="Notes"
                    value={data.notes}
                    handleChange={handleFormDataChange}
                />
            </FormItem>

            <FormItem classes="journal-form-item journal-form-link-to-site">
                <Input
                    id="linkToSite"
                    text="Link to Site"
                    value={data.linkToSite}
                    required={true}
                    handleChange={handleFormDataChange}
                />
                <InputErrorMessage
                    hasError={hasErrors && data.linkToSite === ""}
                    message={errorMessages["linkToSiteRequired"]}
                />
            </FormItem>

            <div className="journal-form-button-container">
                <Button
                    id="journal-form-cancel"
                    type="button"
                    text="Cancel"
                    classes="journal-form-button cancel journal-form-cancel-button"
                    handleClick={handleCancelForm}
                />
                <Button
                    id="journal-form-submit"
                    type="submit"
                    text="Submit"
                    classes="journal-form-button journal-form-submit-button"
                />
            </div>
        </form>
    );
};

export default JournalForm;
