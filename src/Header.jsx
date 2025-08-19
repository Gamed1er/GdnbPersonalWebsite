import "./Header.css";

function Header() {
  return (
    <header className="navbar">
      {/* 左邊 Logo */}
      <div className="logo">
        <img src="/src/assets/logo.png" alt="頻道 Logo" />
        <h1>遊戲亡的個人網頁</h1>
      </div>

      {/* 右邊導覽連結 */}
      <nav>
        <ul>
          <li><a href="/">首頁</a></li>
          <li><a href="/blog">部落格</a></li>
          <li><a href="/maps">地圖下載</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
