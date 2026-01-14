export default function MovieDetail({movie, onClose, isFavorite, onToggleFavorite}){
    const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : `https://via.placeholder.com/500x750?text=No+Image`
    return (
        <div className="modal modal-open">
            <div className="modal-box w-full max-w-2xl sm:max-w-3xl bg-base-100 dark:bg-slate-800 shadow-xl">
                <h3 className="font-bold text-xl sm:text-2xl mb-4 dark:text-white">{movie.title}</h3>
            {/* poster */}
                <img src={posterUrl} alt={movie.title} className="rounded-lg mb-4 w-full object-container max-h-96" />
            {/* dscription */}
                <div className=" text-left space-y-2 dark:text-slate-300">
                    <p className="leading-relaxed">{movie.overview}</p>
                    <p className="mb-2"> <span> Release Date:</span> {movie.release_date || "N/A"} </p>
                    <p className="font-semiblod"> <span>Rating: </span> {movie.vote_average  || "N/A"} ★</p>
                    <p className="font-semiblod"> <span>Genres: </span> {movie.genres ? movie.genres.map(g => g.name).join(",") : "N/A"} </p>
                </div>
            {/* btn */}
                <div className="flex flex-wrap gap-3 justify-end mt-6">
                    <button onClick={onToggleFavorite} className={`btn ${isFavorite ? "btn-error" : "btn-secondary"}`}>
                        {isFavorite ? "Remove from Favorite" : "Add to Favorite"}
                    </button>
                    <button className="btn" onClick={onClose}>Close</button>
                </div>
                {/* MOdal background */}
                <div className="modal-backdrop" onClick={onClose}></div>
            </div>
        </div>
    )
}