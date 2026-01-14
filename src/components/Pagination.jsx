export default function Pagination({currentPagePage, totalPages, onPageChange}){
    const range = 3 // số trang hiển thị mỗi bên của trang hiện tại
    const start = Math.max(1, currentPagePage - range)
    const end = Math.min(totalPages, currentPagePage + range)
    const pages = Array.from({length: end - start + 1}, (_, i) => start + i)
    return(
        <div className="flex justify-center mt-4 flex-wrap gap-1">
            <button className=" btn"
                disabled={currentPagePage === 1}
                onClick={() => onPageChange(1)} >
            trước
            </button>
            {start > 1 && <button className="btn btn-disabled">...</button>}
            {pages.map((page) => (
                <button onClick={()=> onPageChange(page)} className={`btn ${page === currentPagePage ? "btn-primary" : ""}`} key={page}>  {page} </button>
            ))}
            {end < totalPages && <button className="btn btn-disabled">...</button>}
            <button className="btn" disabled={currentPagePage === totalPages} onClick={()=>onPageChange(totalPages)}> kế</button>

        

            
        </div>
    )
}