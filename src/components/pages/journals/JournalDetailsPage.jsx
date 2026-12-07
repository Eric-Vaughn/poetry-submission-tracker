import { useParams } from "react-router";

const JournalDetailsPage = ({ journalList }) => {
    const { id } = useParams();

    const journal = journalList.find(journal => String(journal.id) === id);

    if (!journal) {
        return (
            // TODO: Create an error page
            <p>ERROR: Journal does not exist.</p>
        );
    }

    return (
        <main>
            <p>Test</p>
        </main>
    );
};

export default JournalDetailsPage;
