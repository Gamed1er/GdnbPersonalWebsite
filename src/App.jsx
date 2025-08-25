import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Main from './main/App.jsx'
import Blog from './blog/App.jsx'
import Post from './post/App.jsx'

function App() {
    return (
      <>
        <Router>
            <Routes>
                <Route path="/" element={<Main/>}/>
                <Route path="/home" element={<Main/>}/>
                <Route path="/blog" element={<Blog />} />
                <Route path="/post" element={<Post />} />
            </Routes>
        </Router>
      </>
      
    );
}

export default App;
