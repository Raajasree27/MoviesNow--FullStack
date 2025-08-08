import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import './stylesheets/sizes.css';
import "./stylesheets/alignments.css";
import "./stylesheets/form-elements.css";
import "./stylesheets/custom.css";
import "./stylesheets/theme.css";
import ProtectedRoute from "./components/ProtectedRoute";
import { useSelector } from "react-redux";
import Admin from "./pages/Admin";
import Profile from "./pages/Profile";
import TheatreForMovie from "./pages/TheatreForMovie";
import BookShow from "./pages/BookShow";


function App() {
  const { loading } = useSelector((state) => state.loaders);
  return (
    <div >
      {/* <h1>Shey Movies</h1> */}
      {loading && <div className="loader-parent">
        <div className="loader"></div>
      </div>}
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />          
          <Route path="/movie/:id" element={<ProtectedRoute><TheatreForMovie /></ProtectedRoute>} />          
          <Route path="/book-show/:id" element={<ProtectedRoute><BookShow/></ProtectedRoute>} />          
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><Admin/></ProtectedRoute>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} /> 
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;



// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { setUser } from "./redux/usersSlice"; // ✅ Correct import
// import { axiosInstance } from "./apicalls";
// import { BrowserRouter, Route, Routes } from "react-router-dom";

// import Home from "./pages/Home";
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Admin from "./pages/Admin";
// import Profile from "./pages/Profile";
// import TheatreForMovie from "./pages/TheatreForMovie";
// import BookShow from "./pages/BookShow";

// import ProtectedRoute from "./components/ProtectedRoute";

// import './stylesheets/sizes.css';
// import './stylesheets/alignments.css';
// import './stylesheets/form-elements.css';
// import './stylesheets/custom.css';
// import './stylesheets/theme.css';

// function App() {
//   const { loading } = useSelector((state) => state.loaders);
//   const dispatch = useDispatch();

//   const getCurrentUser = async () => {
//     try {
//       const response = await axiosInstance.get("/api/users/get-current-user");
//       if (response.data.success && response.data.data) {
//         dispatch(setUser(response.data.data)); // ✅ Correct dispatch
//       } else {
//         localStorage.removeItem("token");
//       }
//     } catch (error) {
//       console.error("Error fetching user:", error);
//       localStorage.removeItem("token");
//     }
//   };

//   useEffect(() => {
//     if (localStorage.getItem("token")) {
//       getCurrentUser();
//     }
//   }, []);

//   return (
//     <div>
//       {loading && (
//         <div className="loader-parent">
//           <div className="loader"></div>
//         </div>
//       )}
//       <BrowserRouter>
//         <Routes>
//           <Route path="/" element={<ProtectedRoute><Home /></ProtectedRoute>} />
//           <Route path="/movie/:id" element={<ProtectedRoute><TheatreForMovie /></ProtectedRoute>} />
//           <Route path="/book-show/:id" element={<ProtectedRoute><BookShow /></ProtectedRoute>} />
//           <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
//           <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//         </Routes>
//       </BrowserRouter>
//     </div>
//   );
// }

// export default App;
