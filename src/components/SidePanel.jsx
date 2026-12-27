import { Link } from 'react-router-dom'

function SidePanel() {
    return (
        <div className="hidden lg:flex flex-col justify-between p-12 bg-emerald-950 text-white">
            <Link to="/" className="font-display text-2xl font-bold">
                On<span className="text-amber-300">Board</span>
            </Link>

            <div>
                <p className="mb-8 max-w-md font-display text-4xl leading-tight font-bold">
                    From the first profile to the first day at work.
                </p>
                <div className="flex gap-2 text-sm font-semibold">
                    <span className="px-3 py-1 bg-sky-200 text-sky-900 rounded-full">Applied</span>
                    <span className="px-3 py-1 bg-amber-200 text-amber-900 rounded-full">Interview</span>
                    <span className="px-3 py-1 bg-emerald-200 text-emerald-900 rounded-full">Hired</span>
                </div>
            </div>

            <p className="text-sm text-emerald-200">OnBoard, a school project.</p>
        </div>
    )
}

export default SidePanel