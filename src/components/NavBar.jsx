export default function NavBar({title}) {
    return(
        <nav className="w-full h-[74px] bg-white border-b border-gray-200 flex items-center px-4">
            <img src="/favicon.png" alt="logo" className="w-10 h-10 object-contain bg-gray-200 rounded-full mr-4"></img>
            <h1 className="font-2xl">{title}</h1>
        </nav>
    )
}