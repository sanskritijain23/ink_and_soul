
import Sidebar from './Sidebar'


function AppLayout ({ children }){
    return (
        <div className='flex h-screen overflow-hidden bg-paper text-ink'>
            <Sidebar />
            <main className='h-screen min-w-0 flex-1 overflow-x-hidden overflow-y-auto'>
                {children}
            </main>
        </div>
    )
}

export default AppLayout