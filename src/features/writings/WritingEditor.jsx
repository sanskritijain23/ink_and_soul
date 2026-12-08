import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Feather, Save, Plus, Trash2 } from 'lucide-react'
import {
    addRecord,
    getAllRecords,
    updateRecord,
    deleteRecord,
    getRecord,
} from '../../services/db'
import RichTextEditor from "./components/RichTextEditor";
import { writingThemes, defaultWritingTheme } from "./writingThemes";


function getPlaintext(content = '') {
    const document = new
       DOMParser().parseFromString(content, 'text/html')
       return document.body.textContent || ''
}

function WritingEditor() {
    const location = useLocation()
    const navigate = useNavigate()
    const [searchParams, setSearchParams] = useSearchParams()
    const editId = searchParams.get("edit")
    const [writings, setWritings] = useState([])
    const [activeId, setActiveId] = useState(null)
    const [title, setTitle] = useState('')
    const [writingType, setWritingType] = useState('')
    const [content, setContent] = useState('')
    const [theme, setTheme] = useState(defaultWritingTheme)
    const [showThemeStudio, setShowThemeStudio] = useState(false)
    const [fontFamily, setFontFamily] = useState('reading')
    const [fontSize, setFontSize] = useState('medium')
    const [searchTerm, setSearchTerm] = useState('')
    const [typeFilter, setTypeFilter] = useState('All')
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')

    useEffect(() => {
        async function loadWritings() {
            try {
                const records = await getAllRecords('writings')
                setWritings(
                    records.sort(
                        (a, b) => 
                            new Date(b.updatedAt) - new Date(a.updatedAt)
                    )
                )
            }
            catch (error) {
                console.error('Could not load writings:', error)
                setMessage('Your writings could not be loaded.')
            }
            finally {
                setLoading(false)
            }
        }
        loadWritings()
    }, [])

    useEffect(() => {
        const inspirationPrompt = location.state?.inspirationPrompt
        if(!inspirationPrompt) return
        setActiveId(null)
        setTitle(inspirationPrompt.title || '')
        setContent(inspirationPrompt.content || '')
        setWritingType(inspirationPrompt.type || 'Inspired writing')
        setMessage('Your inspiration is ready. Make it your own.')
        navigate(location.pathname, {
            replace: true,
            state: null,
        })
    }, [location.state, location.pathname, navigate])

    useEffect(() => {
        if (!editId) return
        async function loadSelectedWriting() {
            try {
                const writing = await getRecord("writings", editId)
                if (!writing) {
                    setMessage("Writing not found.")
                    setSearchParams({}, { replace: true })
                    return
                }
                openWriting(writing)
            }
            catch (error) {
                console.error("Could not open writings:")
                setMessage("Could not open this writing.")
            }
        }
        loadSelectedWriting()
    }, [editId])

    function startNewWriting() {
        setActiveId(null)
        setTitle('')
        setContent('')
        setWritingType('')
        setTheme(defaultWritingTheme)
        setMessage('')
    }

    function openWriting(writing) {
        setActiveId(writing.id)
        setTitle(writing.title)
        setContent(writing.content)
        setWritingType(writing.type ?? '')
        setTheme(writing.theme ?? defaultWritingTheme)
        setMessage('')
        setSearchParams({ edit: writing.id })
    }

    async function handleSave() {
        if (!title.trim() && !getPlaintext(content).trim()) {
            setMessage('Write something before saving.')
            return
        }

        const now = new Date().toISOString()

        try {
        const existingWriting = activeId
            ? writings.find((writing) => writing.id === activeId) ||
              await getRecord('writings', activeId)
            : null

        const record = {
            ...(existingWriting || {}),
            id: activeId ?? crypto.randomUUID(),
            title: title.trim() || 'Untitled',
            type: writingType.trim(),
            content,
            theme,
            createdAt: existingWriting?.createdAt || now,
            updatedAt: now,
        }

            if (activeId) {
                await updateRecord('writings', record)

            }
            else {
                await addRecord('writings', record)
                setActiveId(record.id)
                setSearchParams({ edit: record.id }, { replace: true })
            }

            const records = await getAllRecords('writings')

            setWritings(
                records.sort(
                    (a,b) =>
                        new Date(b.updatedAt) - new Date(a.updatedAt)
                )
            )

            setMessage('Your words have been saved.')
        }
        catch (error) {
            console.error('Could not save writing:', error)
            setMessage('Could not save. Please try again.')
        }
    }

    async function handleDelete(writingId = activeId) {
        if (!writingId) return
        const confirmed = window.confirm(
            'Are you sure you want to delete this writing?'
        )
        if (!confirmed) return
        try {
            await deleteRecord('writings', writingId)
            setWritings((previousWritings) => previousWritings.filter(
                (writing) => writing.id !== writingId
            ))
            if (activeId === writingId) {
                startNewWriting()
                setSearchParams({}, { replace: true })
            }
            setMessage('Writing deleted successfully.')
        }
        catch (error) {
            console.error('Could not delete writing:', error)
            setMessage('Could not delete. Please try again.')
        }
    }

    const writingTypes = [
        ...new Set(
            writings.map((writing) => writing.type ?.trim()).filter(Boolean)
        ),
    ].sort((a,b) => a.localeCompare(b))

    const filterWritings = writings.filter((writing) => {
        const matchesSearch = writing.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        getPlaintext(writing.content).toLowerCase().includes(searchTerm.toLowerCase())

        const matchesType = typeFilter === 'All' || writing.type === typeFilter
        return matchesSearch && matchesType
    })
    const recentWritings = filterWritings.slice(0, 5)

    return (
        <div className="min-h-screen bg-paper px-6 py-10 md:px-10">
            <div className="mx-auto max-w-6xl">
                <button 
                   onClick={() => navigate('/')}
                   className="mb-8 flex items-center gap-2 text-sm text-ink-muted transition hover:text-sage-ink">
                      <ArrowLeft size={17} />
                       Back
                   </button>

                   <header className="mb-10">
                       <div className="mb-3 flex items-center gap-2 text-sage-ink">
                           <Feather size={18} />
                           <span className="text-xs uppercase tracking-[0.2em]">
                                Your personal pages
                           </span>
                       </div>

                       <h1 className="font-display text-4xl text-ink md:text-5xl">
                           A page of your own.
                       </h1>

                       <p className="mt-3 font-reading italic text-ink-muted">
                           No rules. No rush. Just your words.
                       </p>
                   </header>

                   <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
                        <section className="rounded-3xl border border-paper-border bg-paper-card p-6 shadow-sm md:p-8">
                            <div className="mb-6">
                                <label 
                                   htmlFor="writing-type"
                                   className="mb-2 block text-xs uppercase tracking-[0.18em] text-ink-muted">
                                      This piece is...
                                   </label>

                                   <input 
                                      id="writing-type"
                                      type="text"
                                      value={writingType}
                                      onChange={(event) => setWritingType(event.target.value)}
                                      placeholder="Poetry, reflection, ghazal..."
                                      className="w-full border-b border-paper-border bg-transparent pb-3 font-reading text-base italic text-ink outline-none placeholder:text-ink-muted/60 focus:border-sage-dark" />

                            </div>
                            <input 
                               value={title}
                               onChange={(event) => setTitle(event.target.value)}
                               placeholder="Give this piece a title..."
                               className="mb-6 w-full border-b border-paper-border bg-transparent pb-4 font-display text-3xl text-ink outline-none placeholder:text-ink-muted/60 focus:border-sage-dark md:text-4xl" />
                               <div className="mb-7">
                                   <div className="mb-4 flex items-start justify-between gap-4">
                                        <div>
                                            <p className="text-xs uppercase tracking-[0.18em] text-ink-muted">
                                                Appearance
                                            </p>
                                            <p className="mt-1 font-reading text-sm italic text-ink-muted">
                                                Choose the mood for this page.
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => setShowThemeStudio((previous) => !previous)}
                                            className="shrink-0 rounded-lg border border-paper-border px-3 py-2 text-xs font-medium text-ink-muted transition hover:border-sage-dark hover:bg-sage/20 hover:text-sage-ink">
                                                {showThemeStudio ? 'Close Studio' : 'Customize'}
                                            </button>
                                   </div>
                                   {showThemeStudio && (
                                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                        {writingThemes.map((writingTheme) => {
                                            const colors = writingTheme.colors
                                            const isSelected = theme === writingTheme.id
                                            return (
                                                <button 
                                                    key={writingTheme.id}
                                                    type="button"
                                                    onClick={() => setTheme(writingTheme.id)}
                                                    aria-pressed={isSelected}
                                                    className={`overflow-hidden rounded-xl border-2 text-left transition duration-200 hover:-translate-y-1 hover:shadow-md ${
                                                        isSelected
                                                        ? 'border-sage-dark shadow-md'
                                                        : 'border-paper-border hover:border-sage-dark/50'
                                                    }`}
                                                >
                                                    <div
                                                        style={{
                                                            backgroundColor: colors.background,
                                                            color: colors.text,
                                                        }}
                                                        className="min-h-[112px] p-3"
                                                    >
                                                        <div
                                                            style={{ backgroundColor: colors.accent }}
                                                            className="mb-3 h-1 w-8 rounded-full"
                                                        />

                                                        <p
                                                            style={{ color: colors.heading }}
                                                            className="font-display text-lg font-semibold leading-tight"
                                                        >
                                                            A little story...
                                                        </p>

                                                        <p className="mt-2 font-reading text-xs leading-5 opacity-80">
                                                            Some words stay with us, long after the moment has passed.
                                                        </p>
                                                    </div>

                                                    <div className="flex items-center justify-between gap-2 bg-paper-card px-3 py-2.5">
                                                        <div>
                                                            <p className="text-sm font-medium text-ink">
                                                                {writingTheme.name}
                                                            </p>
                                                            <p className="mt-0.5 text-[10px] text-ink-muted">
                                                                {writingTheme.description}
                                                            </p>
                                                        </div>

                                                        {isSelected && (
                                                            <span className="shrink-0 text-xs font-medium text-sage-ink">
                                                                ✓
                                                            </span>
                                                            )}
                                                    </div>
                                                </button>
                                            )
                                        })}
                                   </div>
                                    
                                   
                                   )}
                               </div>
                               <RichTextEditor
                                   value={content}
                                   onChange={setContent}
                                   theme={theme}
                                   fontFamily={fontFamily}
                                   fontSize={fontSize} />
                                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-paper-border pt-5">
                                    <p className="text-sm text-ink-muted">
                                        {getPlaintext(content).trim()
                                            ? getPlaintext(content).trim().split(/\s+/).length
                                            : 0
                                        } words

                                    </p>
                                    <button 
                                      onClick={handleSave}
                                      className="flex items-center gap-2 rounded-xl bg-sage-ink px-5 py-3 text-sm font-medium text-white transition hover:bg-[#304536] active:scale-[0.98]" >
                                        <Save size={16} />
                                        Save writing
                                        </button> 

                                    {activeId && (
                                        <button 
                                           onClick={() => handleDelete()}
                                           className="flex items-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm text-red-700 transition hover:bg-red-50">
                                            <Trash2 size={16} />
                                            Delete writing
                                           </button>
                                    )}
                                  </div>

                                  {message && (
                                    <p role="status" className="mt-4 text-sm text-sage-ink">
                                        {message}
                                    </p>
                                  )}
                        </section>

                        <aside className="h-fit rounded-3xl border border-paper-border bg-paper-card p-5">
                            <div className="mb-5 flex items-center justify-between gap-2">
                                <h2 className="font-display text-2xl text-ink">
                                    Your writings
                                </h2>
                                
                                <button onClick={() => navigate("/saved-writings")}
                                className="mt-1 text-xs font-medium text-sage-ink hover:underline">
                                    View all writings →
                                </button>
                                <button 
                                   onClick={() => {
                                    startNewWriting()
                                    setSearchParams({})
                                   }}
                                   aria-label="Create new writing"
                                   title="Create new writing"
                                   className="rounded-lg bg-sage p-2 text-sage-ink transition hover:bg-sage-dark">
                                    <Plus size={18} />

                                </button>
                            </div>

                            <div className="mb-4 space-y-3">
                                <div className="relative">
                                    <input 
                                        type="text"
                                        value={searchTerm}
                                        onChange={(event) => setSearchTerm(event.target.value)}
                                        placeholder="Search your words..."
                                        aria-label="Search writings"
                                        className="w-full rounded-xl border border-paper-border bg-paper px-4 py-3 text-sm text-ink outline-none transition focus:border-sage-dark"/>

                                </div>
                                <select 
                                    value={typeFilter}
                                    onChange={(event) => setTypeFilter(event.target.value)}
                                    aria-label="Filter writings by type"
                                    className="w-full rounded-xl border border-paper-border bg-paper px-3 py-2.5 text-sm text-ink outline-none focus:border-sage-dark">
                                        <option value="All">All writings</option>
                                        {writingTypes.map((type) => (
                                            <option key={type} value={type}>
                                                {type}
                                            </option>
                                        ))}
                                    </select>
                            </div>

                            {loading ? (
                                <p className="text-sm text-ink-muted">
                                    Opening your pages...
                                </p>
                            ) : writings.length === 0 ? (
                                <p className="font-reading text-sm italic leading-6 text-ink-muted">
                                    Your saved words will find a home here.
                                </p>
                            ) : filterWritings.length === 0 ? (
                                <p className="py-5 text-center font-reading text-sm italic text-ink-muted">
                                    No writings found. Try another search. 
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {recentWritings.map((writing) => (
                                    <div
                                        key={writing.id}
                                        className={`group rounded-xl border p-4 transition ${
                                        activeId === writing.id
                                        ? 'border-sage-dark bg-sage/60'
                                        : 'border-transparent hover:border-paper-border hover:bg-paper'
                                    }`}
                                    >
                                        <button
                                            onClick={() => openWriting(writing)}
                                            className="w-full text-left"
                                        >
                                            <span className="block truncate font-display text-lg text-ink">
                                                {writing.title}
                                            </span>

                                            <span className="mt-1 block text-xs text-ink-muted">
                                                {new Date(writing.updatedAt).toLocaleDateString()}
                                            </span>

                                            {writing.type?.trim() && (
                                            <span className="mt-2 inline-block rounded-full bg-sage px-2.5 py-1 text-xs text-sage-ink">
                                                {writing.type}
                                            </span>
                                            )}

                                            <span className="mt-2 block text-sm leading-6 text-ink-muted">
                                                {getPlaintext(writing.content).length > 85
                                                    ? `${getPlaintext(writing.content).slice(0,85)}...`
                                                    : getPlaintext(writing.content)
                                                }
                                            </span>
                                        </button>

                                        <div className="mt-3 flex justify-end border-t border-paper-border/70 pt-2">
                                            <button
                                                onClick={() => handleDelete(writing.id)}
                                                aria-label={`Delete ${writing.title}`}
                                                title="Delete writing"
                                                className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs text-ink-muted transition hover:bg-red-50 hover:text-red-700"
                                            >
                                                <Trash2 size={14} />
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            )
                            }
                        </aside>
                   </div>
            </div>
        </div>
    )
}

export default WritingEditor