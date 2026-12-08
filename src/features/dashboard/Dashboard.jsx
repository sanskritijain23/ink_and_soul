import heroImage from "../../assets/hero.png";
import museBanner from "../../assets/muse-banner.png";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { BookOpen, Feather, Quote, Sparkles } from "lucide-react";
import { getAllRecords } from "../../services/db";

function getPlaintext(content = "") {
    const doc = new DOMParser().parseFromString(content, "text/html")
    return doc.body.textContent || ""
}


function Dashboard() {
    const [writingsCount, setWritingsCount] = useState(0)
    const [recentWritings, setRecentWritings] = useState([])
    const [booksCount, setBooksCount] = useState(0)
    const [quotesCount, setQuotesCount] = useState(0)

    useEffect(() => {
        async function loadWritingsCount() {
            try {
                const [records, books, quotes] = await Promise.all([
                    getAllRecords('writings'),
                    getAllRecords('books'),
                    getAllRecords('quotes')
                ])

                setWritingsCount(records.length)
                setBooksCount(books.length)
                setQuotesCount(quotes.length)

                const latestWritings = [...records].sort((a,b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0,3)

                setRecentWritings(latestWritings)
            }
            catch (error) {
                console.error('Could not load writing count:', error)
            }
        }
        loadWritingsCount()

    },[])

    const stats = [
        { label: 'Pieces written', value: writingsCount, icon: Feather },
        { label: 'Books explored', value: booksCount, icon: BookOpen },
        { label: 'Quotes collected', value: quotesCount, icon: Quote },
    ]

    return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-12">

           <section className="relative mb-10 overrflow-hidden rounded-[2rem] border border-paper-border bg-paper-card">
               <div className="grid min-h-[390px] md:grid-cols-[1.05fr_0.95fr]">
                    <div className="relative z-10 flex flex-col justify-center px-7 py-12 md:px-12 md:py-14">
                        <p className="mb-5 font-sans text-[11px] uppercase tracking-[0.3em] text-burgundy">
                            INK & SOUL · YOUR LITERARY SPACE
                        </p>
                        <h1 className="max-w-xl font-display text-5xl font-medium leading-[0.95] tracking-tight text-ink md:text-6xl lg:text-7xl">
                            A place for the words
                            <span className="block italic text-burgundy">
                                you keep.
                            </span>
                        </h1>
                        <p className="mt-6 max-w-md font-reading text-base leading-7 text-ink-brown md:text-lg">
                            Write something that matters.
                            Read something slowly.
                            Keep what stays.
                        </p>
                        <div className="mt-8">
                            <Link 
                               to="/writings"
                               className="inline-flex items-center gap-3 rounded-full bg-burgundy px-6 py-3 font-sans text-sm font-medium text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-burgundy-dark hover:shadow-lg">
                                <Feather size={16} strokeWidth={1.7} />
                                Begin Writing
                                <span className="text-lg leading-none">
                                    →
                                </span>
                               </Link>

                        </div>
                    </div>
                    <div className="relative min-h-[280px] overflow-hidden md:min-h-full">
                        <img 
                            src={heroImage}
                            alt="Books and a quiet writing corner"
                            className="absolute inset-0 h-full w-full object-cover"/>
                        <div className="absolute inset-0 bg-gradient-to-r from-paper-card/30 via-transparent to-transparent"/>
                    </div>
               </div>
              
           </section>

           <section className="border-y border-paper-border py-7">

            <div className="grid grid-cols-1 sm:grid-cols-3">
                {stats.map((stat, index) => {
                    const Icon = stat.icon

                    return (
                        <div 
                          key={stat.label}
                          className={`group flex items-center gap-4 px-4 py-3 transition-all duration-300 sm:justify-center ${
                            index === 0
                                ? 'border-sage-dark/40 bg-sage/70 hover:bg-sage'
                                : index === 1
                                    ? 'border-paper-border bg-paper-card hover:border-sage-dark/50'
                                    : 'border-rose-dark/40 bg-rose/40 hover:bg-rose/60'
                                }`}
                        >
                            <div className="flex items-center gap-4">
                                <p className="font-sans text-sm text-ink-muted">
                                    {stat.label}
                                </p>

                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-paper-border bg-paper-card text-forest transition-transform duration-300 group-hover:scale-105">
                                    <Icon size={19} strokeWidth={1.6} />
                                </div>
                            </div>

                            <div>
                                <p className="font-display text-4xl font-medium leading-none text-ink">
                                    {stat.value}
                                </p>
                                <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                                    {stat.label}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>
           </section>

           <section className="mt-14">
              <div className="mb-6 flex items-end justify-between">
                 <div>
                    <p className="mb-2 font-sans text-[10px] uppercase tracking-[0.25em] text-burgundy">
                        YOUR WRITING SPACE
                    </p>
                    <h2 className="font-display text-3xl font-medium text-ink md:text-4xl">
                        Return to a thought.
                    </h2>
                    <p className="mt-2 font-reading text-sm italic text-ink-muted">
                        Some words deserve another visit.
                    </p>
                 </div>
                 <Link 
                     to="/saved-writings"
                     className="hidden font-sans text-xs text-burgundy transition-colors hover:text-forest sm:block">
                        View all writings →
                     </Link>
              </div>
              {recentWritings.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-paper-border bg-paper-card px-6 py-12 text-center">
                    <Feather size={28} className="mx-auto mb-4 text-burgundy/70" />
                    <h3 className="font-display text-2xl text-ink">
                        Your pages are waiting.
                    </h3>
                    <p className="mt-2 font-reading text-sm italic text-ink-muted">
                        Every beautiful collection begins with a single sentence.
                    </p>
                    <Link 
                        to="/writings"
                        className="mt-5 inline-flex rounded-full bg-burgundy px-5 py-2.5 font-sans text-xs text-paper transition hover:bg-burgundy-dark">
                            Begin writing →
                        </Link>
                  </div>  
              ) : (
                <div className="grid gap-4 lg:grid-cols-[1.4fr_0.8fr]">
                    <article className="group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl border border-paper-border bg-paper-card p-7 transition-all duration-300 hover:border-clay/70 hover:shadow-lg md:p-9">
                        <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full border border-clay/20 transition-transform duration-700 group-hover:scale-110" />
                        <div className="relative">
                            <div className="mb-7 flex items-center justify-between">
                                <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-burgundy">
                                    MOST RECENT · FRAGMENT 01
                                </span>
                                <Feather size={19} className="text-clay" />
                            </div>
                            <h3 className="max-w-lg font-display text-3xl font-medium leading-tight text-ink md:text-4xl">
                                {recentWritings[0].title || "Untitled"}
                            </h3>
                                <div className="my-5 h-px w-12 bg-clay"/>
                                <p className="max-w-lg line-clamp-3 font-reading text-sm leading-7 text-ink-muted">
                                    {getPlaintext(recentWritings[0].content) || "A thought waiting to be completed..."}
                                </p>
                        </div>
                            
                            <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper-border pt-5">
                                <span className="font-sans text-xs text-ink-muted">
                                    Last revisited .{" "}
                                       {recentWritings[0].updatedAt
                                           ? new 
                                           Date(recentWritings[0].updatedAt).toLocaleDateString("en-IN", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric",
                                            })
                                      : "Recently"}
                                </span>
                                <Link 
                                    to={`/writings?edit=${recentWritings[0].id}`}
                                    className="inline-flex items-center gap-2 font-sans text-xs font-medium text-burgundy transition-all hover:gap-3">
                                        Continue writing →
                                    </Link>

                            </div>
                        
                    </article>
                    <div className="flex flex-col gap-4">
                        {recentWritings.slice(1).map((writing, index) => (
                            <article
                                key={writing.id}
                                className="group flex flex-1 flex-col justify-between rounded-2xl border border-paper-border bg-paper/70 p-6 transition-all duration-300 hover:bg-paper-card hover:shadow-md">
                                    <div>
                                        <div className="mb-4 flex items-center justify-between">
                                            <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                                                FRAGMENT 0{index + 2}
                                            </span>
                                            <Feather size={15} className="text-clay" />

                                        </div>
                                        <h3 className="font-display text-2xl leading-tight text-ink">
                                            {writing.title || "Untitled"}
                                        </h3>
                                        <p className="mt-3 line-clamp-2 font-reading text-xs leading-6 text-ink-muted">
                                            {getPlaintext(writing.content) || "A thought waiting to be completed..."}
                                        </p>
                                    </div>
                                    <div className="mt-5 border-t border-paper-border pt-3 ">
                                        <span className="font-sans text-[11px] text-ink-muted">
                                             {writing.updatedAt
                                                ? new Date(writing.updatedAt).toLocaleDateString("en-IN", {
                                                    day: "numeric",
                                                    month: "short",
                                            })
                                                : "Recently"}
                                        </span>
                                    </div>
                                </article>
                        ))}
                    </div>
                </div>
              )  
            }
            <Link
                to="/saved-writings"
                className="mt-5 inline-block font-sans text-xs text-burgundy sm:hidden">
                    View all writings →
                </Link>
           </section>

           <section className="mt-14">
               <div className="group relative isolate overflow-hidden rounded-2xl bg-forest px-7 py-10 md:px-12 md:py-12">
                   <img 
                       src={museBanner}
                       alt=""
                       className="absolute inset-0 -z-20 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/95 via-forest/80 to-forest/30"/>
                    <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
                        <div className="max-w-xl">
                            <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.25em] text-clay-light">
                                A LITTLE SPACE FOR INSPIRATION
                            </p>
                            <h2 className="font-display text-3xl text-white md:text-4xl">
                                When the page feels blank...
                            </h2>
                            <p className="mt-3 font-reading text-sm italic leading-7 text-clay">
                                Perhaps the next sentence is hiding somewhere.
                            </p>
                        </div>
                        <Link
                            to="/inspiration"
                            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-6 py-3 font-sans text-xs font-medium text-forest transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl">
                                Enter The Muse Room
                                <span className="text-base">→</span>
                            </Link>
                    </div>
               </div>
           </section>

           <footer className="flex flex-col items-center justify-between gap-3 py-9 text-center sm:flex-row sm:text-left">
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    YOUR LITTLE UNIVERSE
                </p>
                <p className="font-display text-lg italic text-ink-brown">
                    Keep reading. Keep writing. Keep what matters. 
                </p>
           </footer>
    </div>
    )
}


export default Dashboard