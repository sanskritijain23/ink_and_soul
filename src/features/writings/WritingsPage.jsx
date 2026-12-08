import { useEffect, useState} from "react";
import { useNavigate } from "react-router-dom";
import {
    ArrowLeft,
    BookOpen,
    Feather,
    Search,
    Trash2,
    PenLine,
    Plus,
} from "lucide-react";
import {
    getAllRecords,
    deleteRecord,
} from "../../services/db";

function getPlaintext(content = "") {
    const doc = new DOMParser().parseFromString(content, "text/html");
    return doc.body.textContent || "";
}

function WritingsPage() {
    const [writings, setWritings] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [typeFilter, setTypeFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        async function loadWritings() {
            try {
                const records = await getAllRecords("writings");
                setWritings(
                    records.sort(
                        (a, b) => 
                            new Date(b.updatedAt) - new Date(a.updatedAt)
                    )
                );
            } catch (error) {
                console.error("Could not load writings:", error);
                setMessage("Your writings could not be loaded.")
            }
            finally {
                setLoading(false);
            }
        }
        loadWritings();
    }, []);

    const writingTypes = [
        ...new Set(
            writings
                .map((writing) => writing.type?.trim())
                .filter(Boolean)
        ),

    ].sort((a, b) => a.localeCompare(b));

    const filteredWritings = writings.filter((writing) => {
        const search = searchTerm.toLowerCase();
        const matchesSearch = (writing.title || "").toLowerCase().includes(search) || getPlaintext(writing.content).toLowerCase().includes(search);
        const matchestype = typeFilter === "All" || writing.type === typeFilter;
        return matchesSearch && matchestype;
    });

    function handleEdit(writing) {
        navigate(`/writings?edit=${writing.id}`);
    }

    async function handleDelete(id) {
        const confirmed = window.confirm(
            "Are you sure you want to delete this writing?"
        );
        if (!confirmed) return;
        try {
            await deleteRecord("writings", id);
            setWritings((previous) => previous.filter((writing) => writing.id !== id));
        }
        catch (error) {
            console.error("Could not delete writing:",error);
            setMessage("Could not delete this writing. Please try again.");
        }
    }
    return (
        <div className="min-h-screen bg-paper px-6 py-10 md:px-10">
            <div className="mx-auto max-w-6xl">
                <button onClick={() => navigate("/")}
                className="mb-8 flex items-center gap-2 text-sm text-ink-muted transition hover:text-sage-ink">
                    <ArrowLeft size={17}/>
                    Back
                </button>
                <header className="mb-10">
                    <div className="mb-3 flex items-center gap-2 text-sage-ink">
                        <BookOpen size={18}/>
                        <span className="text-xs uppercase tracking-[0.2em]">
                            Your personal collection
                        </span>
                    </div>
                    <h1 className="font-display text-4xl text-ink md:text-5xl">
                        Saved Writings.
                    </h1>
                    <p className="mt-3 font-reading italic text-ink-muted">
                        Every thought deserves a place to stay.
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                        <p className="text-sm text-ink-muted">
                            {writings.length}{" "}
                            {writings.length === 1 ? "piece" : "pieces"} saved
                        </p>
                        <button onClick={() => navigate("/writings")}
                                className="flex items-center gap-2 rounded-xl bg-sage-ink px-5 py-3 text-sm font-medium text-white transition hover:bg-[#304536] active:scale-[0.98]">
                                    <Plus size={17} />
                                    New writing
                                </button>
                    </div>
                </header>
                <section className="mb-8 rounded-2xl border border-paper-border bg-paper-card p-4 md:p-5">
                    <div className="grid gap-4 md:grid-cols-[1fr_220px]">
                        <div className="relative">
                            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"/>
                            <input type="text"
                                   value={searchTerm}
                                   onChange={(event) => setSearchTerm(event.target.value)}
                                   placeholder="Search your words..."
                                   aria-label="Search writings"
                                   className="w-full rounded-xl border border-paper-border bg-paper py-3 pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-ink-muted/60 focus:border-sage-dark"/>

                        </div>
                        <select value={typeFilter}
                                onChange={(event) => setTypeFilter(event.target.value)}
                                aria-label="Filter writings by type"
                                className="w-full rounded-xl border border-paper-border bg-paper px-4 py-3 text-sm text-ink outline-none focus:border-sage-dark">
                                    <option value="All">All writings</option>

                                    {writingTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type}
                                        </option>
                                    ))}
                                </select>
                    </div>
                </section>

                {loading ? (

                    <div className="py-16 text-center">
                        <p className="font-reading italic text-ink-muted">
                            Gathering your words...
                        </p>
                    </div>

                ) : writings.length === 0 ? (

                    <div className="rounded-3xl border border-paper-border bg-paper-card px-6 py-16 text-center">

                        <Feather
                            size={34}
                            className="mx-auto mb-5 text-sage-ink"
                        />

                        <h2 className="font-display text-2xl text-ink">
                            Nothing written yet.
                        </h2>

                        <p className="mt-3 font-reading italic text-ink-muted">
                            Your first words are waiting to find their home.
                        </p>

                        <button
                            onClick={() => navigate("/writings")}
                            className="mt-6 rounded-xl bg-sage-ink px-5 py-3 text-sm font-medium text-white transition hover:bg-[#304536]"
                        >
                            Begin writing
                        </button>

                    </div>

                ) : filteredWritings.length === 0 ? (

                    <div className="rounded-3xl border border-paper-border bg-paper-card px-6 py-16 text-center">

                        <Search
                            size={30}
                            className="mx-auto mb-4 text-ink-muted"
                        />

                        <h2 className="font-display text-2xl text-ink">
                            No writings found.
                        </h2>

                        <p className="mt-3 font-reading italic text-ink-muted">
                            Try another search or choose a different category.
                        </p>

                        <button
                            onClick={() => {
                                setSearchTerm("");
                                setTypeFilter("All");
                            }}
                            className="mt-5 text-sm font-medium text-sage-ink hover:underline"
                        >
                            Clear filters
                        </button>

                    </div>

                ) : (

                    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

                        {filteredWritings.map((writing) => {

                            const preview = getPlaintext(writing.content);

                            return (

                                <article
                                    key={writing.id}
                                    className="group flex flex-col rounded-2xl border border-paper-border bg-paper-card p-5 transition duration-300 hover:-translate-y-1 hover:border-sage-dark/50 hover:shadow-md"
                                >
                                    <div className="mb-4 flex items-start justify-between gap-3">

                                        <div className="flex items-center gap-2 text-sage-ink">
                                            <Feather size={16} />

                                            <span className="text-xs uppercase tracking-wider">
                                                {writing.type?.trim() || "Personal writing"}
                                            </span>
                                        </div>

                                        <span className="shrink-0 text-xs text-ink-muted">
                                            {writing.updatedAt
                                                ? new Date(writing.updatedAt).toLocaleDateString()
                                                : ""}
                                        </span>

                                    </div>

                                    <div className="flex-1">

                                        <h2 className="font-display text-2xl leading-tight text-ink">
                                            {writing.title || "Untitled"}
                                        </h2>

                                        <p className="mt-3 whitespace-pre-line font-reading text-sm leading-7 text-ink-muted">
                                            {preview.length > 160
                                                ? `${preview.slice(0, 160)}...`
                                                : preview || "A blank page, waiting for words."
                                            }
                                        </p>

                                    </div>

                                    <div className="mt-6 flex items-center justify-between border-t border-paper-border pt-4">

                                        <button
                                            onClick={() => handleEdit(writing)}
                                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-sage-ink transition hover:bg-sage/30"
                                        >
                                            <PenLine size={15} />
                                            Edit writing
                                        </button>


                                        <button
                                            onClick={() => handleDelete(writing.id)}
                                            aria-label={`Delete ${writing.title}`}
                                            title="Delete writing"
                                            className="rounded-lg p-2 text-ink-muted transition hover:bg-red-50 hover:text-red-700"
                                        >
                                            <Trash2 size={16} />
                                        </button>

                                    </div>

                                </article>

                            );

                        })}

                    </div>

                )}


                {message && (
                    <p role="status" className="mt-5 text-center text-sm text-red-700">
                        {message}
                    </p>
                )}

            </div>

        </div>
    );
}

export default WritingsPage;