import styles from './App.module.css'
import Article from './Article';

function App(){

    const views = 114514;
    const title = '這是我的第一篇貼文 !';
    const mdContent = `
# 文章標題

## 副標題

這是一段內文，可以有 **粗體**、*斜體*、~~刪除線~~。

### 插入圖片
![我的圖片](https://placekitten.com/300/200)

### 插入影片 (外部連結)
[YouTube 教學](https://www.youtube.com/watch?v=dQw4w9WgXcQ)

### 插入程式碼
\`\`\`js
console.log("Hello World");
\`\`\`
`;

    return(
        <div className={styles.background}>
            <div className={styles.header}>
                <h1 className={styles.blogTitle}>{title}</h1>
                <br />
            </div>
            <div className={styles.index}>
                <div className={styles.index1}>
                    <div className={styles.authorInfo}>
                        <img src="/src/assets/logo.png" alt="頻道 Logo"/>
                        <p>遊戲亡 • 轉寫於 8 月 25 號 • 讀畢約需 114514 分鐘</p>
                    </div>
                    <div className={styles.views}>
                        當前瀏覽數 : {views}
                    </div>
                </div>
                <Article content={mdContent}/>
            </div>
        </div>
    )
}

export default App;
