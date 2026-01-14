import './index.css'

import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import Spinner from './components/Spinner'
import Err from './components/Err'
import MovieCard from './components/MovieCard'
import MovieDetail from './components/MovieDetail'
import Pagination from './components/Pagination'
import useDarkMode from './components/useDarkMode'
import AuthForm from "./components/AuthForm";
function App() {
  
  const [init, setInit] = useState(false) // phia local
  const [movies, setMovies] = useState([]) // ds luu tru fim
  const [favouriteMovies, setFavouriteMovies] = useState([]) // ds luu tru fim yeu thich
  const [search, setSearch] = useState('') // tim kiem fim
  const [currentPage, setCurrentPage] = useState(1) // trang hien tai
  const [totalPages, setTotalPages] = useState(0) // tong so trang mac dinh = 0
  const [loading, setLoading] = useState(false) // trang thai loading
  const [error, setError] = useState(null) // loi
  const [selectedMovie, setSelectedMovie] = useState(null) // fim duoc chon
  const[view, setView] = useState('search') // quan diem ca nhan, co the la tim kiem, yeu thich
  // const [theme, toggleTheme] = useDarkMode();// darkmode

  const [theme, setThemee] = useState(localStorage.getItem("theme") || "light");
  const [user, setUser] = useState(() => { // loginlogin
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

// goi api 
  const API_Key = import.meta.env.VITE_TMDB_API_KEY  
// xu ly local luu phim yeu thich
// useEffect(()=>{
//   const storedFavourties = JSON.parse(localStorage.getItem("favouriteMovies")) || []
//   setFavouriteMovies(storedFavourties)
//   setInit(true)
// },[])

// hook su dung khi duoc yeu thich
  // useEffect(()=>{
  //   if(init){
  //     localStorage.setItem("favouriteMovies", JSON.stringify(favouriteMovies))
  //   }
  // },[favouriteMovies, init])

  
  // Thêm đoạn này để thay thế việc LƯU phim
useEffect(() => {
  if (user && user.name && init) { // Chỉ lưu khi đã init xong để tránh ghi đè mảng rỗng
    const storageKey = `favouriteMovies_${user.name}`;
    localStorage.setItem(storageKey, JSON.stringify(favouriteMovies));
  }
}, [favouriteMovies, user, init]);

  // lay api
  useEffect(() => {
    if (view === 'favouriteMovies') {
      setMovies([]);
      return;
    }
    // call api
    const fetchMovies = async () =>{
      setLoading (true);
      setError (null);
      try {
        // tao url api
        let url;
        if(search){
          url = `https://api.themoviedb.org/3/search/movie?api_key=${API_Key}&query=${encodeURIComponent(search)}&page=${currentPage}`;
        } else {
          url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_Key}&page=${currentPage}`;
        }
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Khong the tai phim');
        }
        const data = await response.json();
        console.log(data);
        setMovies(data.results);
        setTotalPages(Math.min(data.total_pages || 0,  500)); // gioi han tong so trang toi da la 500
      }catch (error) {
        setError("Khong the tai phim")
      }
      finally {
        setLoading(false);
      }
    }
    fetchMovies();
  }, [view, search, currentPage]);

// ham tim kiem phim
const handleSearch = (term) => {
    setSearch(term);
    setCurrentPage(1);
}
// ham them, xoa muc phim yeu thich
const toggleFavorite = (movie) =>{
// check xem phim da ton tai hay chuwa
  const exists = favouriteMovies.some((f) => f.id === movie.id)
  if (exists) {
    setFavouriteMovies(favouriteMovies.filter((f) => f.id !== movie.id))
  } else {
    const favMovie = {// ham luu phim yeu thich
      id: movie.id,
      title: movie.title,
      poster_path: movie.poster_path,
      release_date: movie.release_date,
      overview: movie.overview,
      vote_average: movie.vote_average
    } ;
    setFavouriteMovies([...favouriteMovies, favMovie]) // luu
  }
}
// Sửa lại đoạn lấy dữ liệu (khoảng dòng 104)
useEffect(() => {
  if (user && user.name) {
    const storageKey = `favouriteMovies_${user.name}`;
    const savedFavs = localStorage.getItem(storageKey);
    
    setFavouriteMovies(savedFavs ? JSON.parse(savedFavs) : []);
    setInit(true); // Đánh dấu đã load xong dữ liệu từ máy người dùng
  } else {
    setFavouriteMovies([]);
    setInit(false);
  }
}, [user]);

// ham mo modal
const openModal = async (movieId) => {
  setError(null)
  try {
    const res = await fetch (
      `https://api.themoviedb.org/3/movie/${movieId}?api_key=${API_Key}`
    ); 
    if(!res.ok) throw new Error ('Failed to fetch movie details')
      const data = await res.json()
      setSelectedMovie(data)
  } catch (err) {
    setError ('Failed to fetch movie details')
  }
}
// ham dong modal
const closeModal = () =>  setSelectedMovie(null);

// ham xem phim da duoc yeu thich hay chua
const isFavorite = (movieId) => favouriteMovies.some((f) => f.id === movieId)
// hien thi ds phim
const displayMovies = view === 'favouriteMovies' ? favouriteMovies : movies;
// ham phan trang
const handlePageChange = (newPage) =>{
  if (newPage >=1 && newPage <= totalPages){
    setCurrentPage(newPage)
  }
}

// Logic Dark Mode
useEffect(() => {
  if (theme === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  localStorage.setItem("theme", theme);
}, [theme]);
const toggleThemeee = () => setThemee(theme === "light" ? "dark" : "light");
// 4. Hàm xử lý khi AuthForm báo đăng nhập thành công
const handleLogin = (userData) => {
  const userObj = { name: userData }; // Hoặc cấu trúc bạn đang dùng
  setUser(userObj);
  localStorage.setItem("user", JSON.stringify(userObj)); // Lệnh quan trọng nhất
};

// 5. Hàm đăng xuất
const handleLogout = () => {
  setUser(null);
  localStorage.removeItem("user");
};

// Nếu chưa có user, chỉ hiện Form Đăng nhập/Đăng ký
if (!user) {
  return <AuthForm onLogin={handleLogin} />;
}
// hien thi tren man hinh
  return (
      <>
        {!user ? (
          /* 1. Nếu chưa đăng nhập: Hiển thị Form Auth (Login/Register) */
          <LoginForm onLogin={handleLogin} />
        ) : (
          /* 2. Nếu đã đăng nhập: Hiển thị nội dung ứng dụng */
          <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
            <div className="container mx-auto p-4 flex flex-col items-center text-center"> 
              
              {/* Header Bar: Chứa thông tin User, Nút Logout và Toggle Theme */}
              <div className="w-full flex justify-between items-center mb-6 bg-slate-100 dark:bg-slate-900 p-4 rounded-2xl shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                  {user && user.name ? user.name[0].toUpperCase() : "U"}
                  </div>
                  <div className="text-left">
                    <p className="text-xs opacity-70">Thành viên</p>
                    <p className="font-bold">{user.name}</p>
                  </div>
                  <button 
                    onClick={handleLogout} 
                    className="ml-4 text-sm text-red-500 hover:text-red-700 font-medium transition-colors"
                  >
                    Đăng xuất 🚪
                  </button>
                </div>
    
                <button onClick={toggleThemeee} className="p-2 bg-gray-200 dark:bg-slate-800 rounded-lg hover:scale-105 transition-transform">
                  {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
                </button>
              </div>
    
              <h1 className="text-4xl font-extrabold mb-6 drop-shadow-2xl text-blue-600 dark:text-blue-400">Movie App 🍿</h1>
              
              {/* Điều hướng Tabs */}
              <div className="tabs tabs-boxed mb-6 dark:bg-slate-800 p-1">
                <a 
                  className={`tab tab-lg ${view === "search" ? "tab-active bg-blue-600 text-white" : "dark:text-slate-300"}`} 
                  onClick={() => {setView("search"); setCurrentPage(1);}}
                >
                  Search/Popular
                </a>
                <a 
                  className={`tab tab-lg ${view === "favouriteMovies" ? "tab-active bg-blue-600 text-white" : "dark:text-slate-300"}`} 
                  onClick={() => {setView("favouriteMovies")}}
                >
                  Favourites ({favouriteMovies.length})
                </a>
              </div>
    
              {/* Nội dung tìm kiếm */}
              {view === "search" && (
                <div className="w-full max-w-md mb-6">
                  <SearchBar onSearch={handleSearch}/>
                </div>
              )}  
              
              {/* Trạng thái Loading/Error */}
              {loading && <Spinner/>}
              {error && <Err message={error}/> }
    
              {/* Danh sách Phim */}
              {!loading && !error && displayMovies.length === 0 && (
                <div className="mt-10 p-10 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl opacity-50">
                  <p className="text-xl">Không có phim trong danh sách 🎬</p>
                  <p className="text-sm">
                    { view === "favouriteMovies" ? "Hãy thêm phim yêu thích của bạn" : "Thử lại với từ khóa khác"}
                  </p>
                </div>
              )}
    
              {!loading && !error && displayMovies.length > 0 && (
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full px-2'>
                  {displayMovies.map((movie)=>(
                    <MovieCard 
                      key={movie.id} 
                      movie={movie} 
                      onToggleFavorite={toggleFavorite} 
                      isFavorite={isFavorite(movie.id)} 
                      onViewDetails={openModal}
                    />
                  ))}
                </div>
              )}
    
              {/* Modal Chi tiết */}
              {selectedMovie && (
                <MovieDetail 
                  movie={selectedMovie} 
                  onClose={closeModal} 
                  isFavorite={isFavorite(selectedMovie.id)} 
                  onToggleFavorite={() => toggleFavorite(selectedMovie)} 
                />
              )}
    
              {/* Phân trang */}
              {view === "search" && totalPages > 1 && !loading && !error && (
                <div className='mt-10 mb-10'>
                  <Pagination 
                    currentPagePage={currentPage} 
                    totalPages={totalPages} 
                    onPageChange={handlePageChange}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </>
    );
}

export default App