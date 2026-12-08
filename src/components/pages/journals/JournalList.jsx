import Journal from "./Journal";

const JournalList = ({ journals = [] }) => {
    return (
        <>
            {journals.map((journal) => (
                <Journal
                    key={journal.id}
                    id={journal.id}
                    name={journal.name}
                    timesPublished={journal.timesPublished}
                    status={journal.status}
                    readingPeriod={journal.readingPeriod}
                />
            ))}
        </>
    );
};

export default JournalList;
