import { BookOpen, Feather, House, Library, Quote, Sparkles, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
    {label: 'Home', icon: House, path:'/'},
    {label: 'My Writings', icon: Feather, path: '/writings'},
    {label: 'Reading Journal', icon: Library, path: '/reading-journal'},
    {label: 'Saved Quotes', icon: Quote, path: '/quotes'},
    {label: 'Inspiration', icon: Sparkles, path: '/inspiration' },
]

function Sidebar () {
    const [isCollapsed, setIsCollapsed] = useState(false)
    const [theme, setTheme] = useState('daylight')
    const applyTheme = (selectedTheme) => {
        setTheme(selectedTheme)
        document.documentElement.dataset.theme = selectedTheme
    }

    return (
        <aside className="flex min-h-screen w-20 shrink-0 flex-col border-r border-white/10 bg-forest text-paper px-2 py-6 md:w-64 md:px-5 md:py-8">
            <div className='mb-10 px-1 md:mb-12 md:px-3'>
                <div className='mb-3 hidden items-center gap-2 text-clay md:flex'>
                    <BookOpen size={19} strokeWidth={1.5} />
                    <span className='font-sans text-[10px] uppercase tracking-[0.22em]'>
                        A space of one's own
                    </span>

                    <button
                        type="button"
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        className="hidden rounded-lg p-2 text-paper/60 transition hover:bg-white/10 hover:text-paper md:flex"
                    >
                        {isCollapsed
                            ? <PanelLeftOpen size={18} />
                            : <PanelLeftClose size={18} />
                        }
                    </button>
                </div>
                <h2 className='hidden font-display text-4xl font-medium tracking-tight text-paper-card transition-colors duration-300 hover:text-sage-ink md:block'>
                    Ink & Soul<span className='text-accent'>.</span>
                </h2>
                <p className='mt-2 hidden font-reading text-sm italic text-paper/60 md:block'>
                    Write freely. Read slowly.
                </p>

            </div>
            <nav className='flex-1'>
                <p className='mb-4 hidden px-3 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted md:block'>
                    Your space
                </p>

                <div className='space-y-1.5'>
                    {navItems.map((item) => {
                        const Icon = item.icon
                        return (
                            <NavLink
                                 key={item.label}
                                 to={item.path}
                                 end={item.path === '/'}
                                 className={({ isActive }) => `group flex w-full items-center justify-center gap-3 rounded-xl border px-2 py-3 text-left font-sans text-sm transition-all duration-300 md:justify-start md:px-3 ${
                                    isActive && item.path !== '#'
                                    ? 'border-white/10 bg-white/10 font-medium text-paper-card shadow-sm'
                                    : 'border-transparent text-paper/65 hover:bg-white/10 hover:text-paper'
                                    }`}
                                 >
                                        {({ isActive }) => (
                                            <>
                                               <Icon 
                                                   size={18}
                                                   strokeWidth={1.6}
                                                   className={`shrink-0 transition-transform duration-300 ${
                                                    isActive ? 'text-clay' : 'group-hover:scale-110'}`} />
                                                    {!isCollapsed && (
                                                        <span className='hidden md:inline'>{item.label}</span>
                                                    )}
                                                    {isActive && !isCollapsed && (
                                                        <span className='ml-auto h-1.5 w-1.5 rounded-full bg-sage-ink' />
                                                        
                                                    )}
                                            </>
                                        )}
                                    </NavLink>
                        )
                    })}
                </div>
            </nav>
             
            {!isCollapsed && (
                <div className='m-8 hidden md:block'>
                <p className='mb-3 px-3 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted'>
                    Atmosphere
                </p>
                <div className='rounded-2xl border border-paper-border bg-paper/60 p-2'>
                    <div className='grid grid-cols-3 gap-1'>
                        <button 
                            type='button'
                            onClick={() => applyTheme('daylight')}
                            className={`group flex flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 transition-all duration-300 ${
                                theme === 'daylight'
                                    ? 'bg-sage text-sage-ink shadow-sm'
                                    : 'text-ink-muted hover:bg-paper hover:text-ink'
                            }`}>
                                <span className='text-base'>☀</span>
                                <span className='font-sans text-[10px] tracking-wide'>
                                    Daylight
                                </span>
                            </button>
                            <button 
                                type='button'
                                onClick={() => applyTheme('midnight')}
                                className={`group flex flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 transition-all duration-300
                                     ${
                                        theme === 'midnight'
                                           ? 'bg-forest text-paper-card shadow-sm'
                                           : 'text-ink-muted hover:bg-paper hover:text-ink'
                                     }    
                                `}>
                                    <span className='text-base'>☾</span>
                                    <span className='font-sans text-[10px] tracking-wide'>
                                        Midnight
                                    </span>
                                </button>
                                <button 
                                    type='button'
                                    onClick={() => applyTheme('rose')}
                                    className={`group flex flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 transition-all duration-300 ${
                                        theme === 'rose'
                                           ? 'bg-rose text-ink shadow-sm'
                                           : 'text-ink-muted hover:bg-paper hover:text-ink'
                                    }`}>
                                        <span className='text-base'>◌</span>
                                        <span className='font-sans text-[10px] tracking-wide'>
                                            Rose
                                        </span>
                                    </button>

                    </div>
                </div>
            </div>

            )}


            {!isCollapsed && (
                <div className='mt-10 hidden border-t border-paper-border px-3 pt-6 md:block'>
                    <p className='font-display text-xl italic leading-relaxed text-white'>
                        "Some things are best understood when written down."
                    </p>
                    <p className='mt-3 font-sans text-[10px] uppercase tracking-[0.18em] text-clay'>
                        A gentle reminder
                    </p>
                </div>
            )}
        </aside>
    )
}

export default Sidebar