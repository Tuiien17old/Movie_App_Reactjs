import { useState } from "react";

export default function AuthForm({ onLogin }) {
const [isRegistering, setIsRegistering] = useState(false);
const [username, setUsername] = useState("");
const [password, setPassword] = useState("");

const handleSubmit = (e) => {
    e.preventDefault();
    
    // 1. Lấy danh sách tài khoản hiện có
    const accounts = JSON.parse(localStorage.getItem("accounts") || "[]");

    if (isRegistering) {
      // 2. LOGIC ĐĂNG KÝ
    const userExists = accounts.find((acc) => acc.username === username);
    if (userExists) {
        alert("⚠️ Tên này đã có người dùng. Vui lòng chọn tên khác!");
    } else {
        const newAccount = { username, password };
        const updatedAccounts = [...accounts, newAccount];
        localStorage.setItem("accounts", JSON.stringify(updatedAccounts));
        alert("✅ Đăng ký thành công! Giờ hãy đăng nhập nhé.");
        setIsRegistering(false); // Chuyển sang màn hình đăng nhập
        setPassword(""); // Xóa mật khẩu cũ cho an toàn
    }
    } else {
      // 3. LOGIC ĐĂNG NHẬP
    const existingUser = accounts.find(
        (acc) => acc.username === username && acc.password === password
    );

    if (existingUser) {
        // Lưu trạng thái đăng nhập để khi F5 không bị mất
        localStorage.setItem("user", JSON.stringify(existingUser));
        onLogin(existingUser.username);
    } else {
        alert("❌ Sai tên đăng nhập hoặc mật khẩu!");
    }
    }
};

return (
    <div className="min-h-screen flex items-center justify-center bg-white dark:bg-slate-950 p-4 transition-colors duration-300">
    <div className="bg-gray-100 dark:bg-slate-900 p-8 rounded-2xl shadow-2xl w-full max-w-md border border-gray-200 dark:border-slate-800">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-slate-900 dark:text-white">
        {isRegistering ? "Đăng ký 📝" : "Đăng nhập 🎬"}
        </h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
        <div>
            <label className="block text-sm font-medium mb-1 dark:text-slate-300">Tên người dùng</label>
            <input 
            type="text" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
            required
            />
        </div>
        <div>
            <label className="block text-sm font-medium mb-1 dark:text-slate-300">Mật khẩu</label>
            <input 
            type="password" 
            vvalue={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg border dark:bg-slate-800 dark:border-slate-700 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
            required
            />
        </div>
        <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg shadow-lg transform active:scale-95 transition-all"
        >
            {isRegistering ? "Tạo tài khoản" : "Vào xem phim ngay"}
        </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        {isRegistering ? "Đã có tài khoản?" : "Chưa có tài khoản?"}
        <button 
            onClick={() => { setIsRegistering(!isRegistering); setPassword(""); }}
            className="ml-2 text-blue-500 hover:underline font-bold"
        >
            {isRegistering ? "Đăng nhập" : "Đăng ký ngay"}
        </button>
        </p>
    </div>
    </div>
);
}