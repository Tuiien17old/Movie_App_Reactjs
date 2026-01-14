import { useState } from "react"

export default function SearchBar({onSearch}) {
    const [term, setTerm] = useState ("")
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(term);
    };
    return (
        <>
        <form onSubmit={handleSubmit} className="flex gap-2 ">
            <input type="text " value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search movies..." className="input input-success w-full max-w-xs bg-white dark:bg-slate-800 text-slate-900 dark:text-white">
            </input>

            <button type="submit" className="btn btn-success">Search</button>
        </form>
        </>
    )
}