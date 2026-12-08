import { BookOpen, Feather, House, Library, Quote, Sparkles, PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
    {label: 'Home', icon: House, path:'/'},
    {label: 'My Writings', icon: Feather, path: '/writings'},
    {label: 'Saved Writings', icon: BookOpen, path: '/saved-writings'},
    {label: 'Reading Journal', icon: Library, path: '/reading-journal'},
    {label: 'Saved Quotes', icon: Quote, path: '/quotes'},
    {label: 'Inspiration', icon: Sparkles, path: '/inspiration' },
]

function Sidebar () {
    const [isMobile, setIsMobile] = useState(() =>
        window.matchMedia('(max-width: 767px)').matches
    )

    const [isCollapsed, setIsCollapsed] = useState(() => {
        const mobile = window.matchMedia('(max-width: 767px)').matches
        if (mobile) return true
        return localStorage.getItem('ink-soul-sidebar-collapsed') === 'true'
    })

    const [theme, setTheme] = useState('daylight')
    const sidebarExpanded = !isCollapsed 


    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 767px)')

        const handleScreenChange = (event) => {
            setIsMobile(event.matches)

            setIsCollapsed(
                event.matches
                    ? true
                    : localStorage.getItem('ink-soul-sidebar-collapsed') === 'true'
                )
        }

        mediaQuery.addEventListener('change', handleScreenChange)

        return () => {
            mediaQuery.removeEventListener('change', handleScreenChange)
        }
    }, [])

    useEffect(() => {
        if(!isMobile){
            localStorage.setItem(
            'ink-soul-sidebar-collapsed',
            String(isCollapsed)
        )
        }
    },[isCollapsed, isMobile])
    const applyTheme = (selectedTheme) => {
        setTheme(selectedTheme)
        document.documentElement.dataset.theme = selectedTheme
    }

    return (
        <aside
            className={`flex min-h-screen shrink-0 flex-col overflow-hidden border-r border-white/10 bg-forest text-paper transition-all duration-300 ${
            sidebarExpanded ? 'w-64' : 'w-[88px]' 
        } px-2 py-6 md:px-5 md:py-8`}
        >
            <div className='mb-10 px-1 md:mb-12 md:px-3'>
                <div className={`mb-3 items-center gap-2 text-clay ${
                    sidebarExpanded ? 'flex' : 'hidden'
                }`}>
                    <BookOpen size={19} strokeWidth={1.5} />
                    <span className='font-sans text-[10px] uppercase tracking-[0.22em]'>
                        A space of one's own
                    </span>
                </div>
               
                {!sidebarExpanded && (
                    <div className='flex flex-col items-center gap-3'>
                        <BookOpen size={22} strokeWidth={1.5}
                        className='text-clay'/>
                        <button 
                            type='button'
                            onClick={() => setIsCollapsed(false)}
                            className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-paper/60 transition hover:bg-white/10 hover:text-paper'
                            aria-label='Expand sidebar'>
                                <PanelLeftOpen size={18} strokeWidth={1.7}/>
                            </button>
                    </div>
                )}
                {sidebarExpanded && (
                    <div className='flex items-center justify-between gap-3'>
                        <h2 className='min-w-0 whitespace-nowrap font-display text-[1.7rem] font-medium leading-none tracking-tight text-paper-card transition-colors duration-300 hover:text-clay'>
                            Ink & Soul <span className='text-accent'>.</span>
                        </h2>
                        <button 
                           type="button"
                           onClick={() => setIsCollapsed(true)}
                           className='flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-paper/60 transition hover:bg-white/10 hover:text-paper'
                           aria-label='Collapse sidebar'
                        >
                            <PanelLeftClose size={18} strokeWidth={1.7}/>
                        </button>
                    </div>
                )

                }
                <p className={`mt-2 font-reading text-sm italic text-paper/60 ${
                    sidebarExpanded ? 'block' : 'hidden'
                }`}>
                    Write freely. Read slowly.
                </p>

            </div>
            <nav className='flex-1'>
                <p className={`mb-4 px-3 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-paper/50 ${
                    sidebarExpanded ? 'block' : 'hidden'
                }`}>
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
                                 className={({ isActive }) => `group flex w-full items-center gap-3 rounded-xl border px-2 py-3 text-left font-sans text-sm transition-all duration-300 
                                 ${
                                    sidebarExpanded
                                      ? 'justify-start px-3'
                                      : 'justify-center px-2'
                                 }
                                 ${
                                    isActive && item.path !== '#'
                                    ? 'border-white/10 bg-white/10 font-medium text-paper-card shadow-sm'
                                    : 'border-transparent text-paper/65 hover:bg-white/10 hover:text-paper'
                                    }`}
                                 >
                                        {({ isActive }) => (
                                            <>
                                            <div className='flex h-5 w-5 shrink-0 items-center justify-center'>
                                                <Icon
                                                    size={18}
                                                    strokeWidth={1.6}
                                                    className={`transition-transform duration-300 ${
                                                        isActive ? 'text-clay' : 'group-hover:scale-110'    
                                                    }`} />  
                                            </div>    
                                                    {sidebarExpanded && (
                                                        <span className='whitespace-nowrap'>{item.label}</span>
                                                    )}
                                                    {isActive && sidebarExpanded && (
                                                        <span className='ml-auto h-1.5 w-1.5 rounded-full bg-clay' />
                                                        
                                                    )}
                                            </>
                                        )}
                                    </NavLink>
                        )
                    })}
                </div>
            </nav>
             
            {sidebarExpanded && (
                <div className='m-4'>
                <p className='mb-3 px-3 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-ink-muted'>
                    Atmosphere
                </p>
                <div className='rounded-2xl border border-white/10 bg-white/5 p-2'>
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


            {sidebarExpanded && (
                <div className='mt-4 border-t border-paper-border px-3 pt-3'>
                    <p className='font-reading text-sm italic leading-relaxed text-paper/80'>
                        "Let your thoughts find their way onto the page."
                    </p>
                    <p className='mt-2 font-sans text-[9px] uppercase tracking-[0.18em] text-clay'>
                        A little reminder
                    </p>
                </div>
            )}
        </aside>
    )
}

export default Sidebar