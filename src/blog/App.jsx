import styles from './App.module.css'
import Post from './post.jsx'

function App() {
    return (
        <div className={styles.background}>
            <div className={styles.header}>
                <h1 className={styles.blogTitle}>部落格</h1>
                <br />
            </div>

            <div className={styles.index}>
                <Post title='貼文1' description='貼文2' image="/src/assets/logo.png" views='114514'/>
                <Post title='貼文2' description='貼文2' image="/src/assets/logo.png"/>
                <Post title='貼文3' description='貼文2' image="/src/assets/logo.png"/>
                <Post title='貼文4' description='貼文2' image="/src/assets/logo.png"/>
            </div>
        </div>
    )
}

export default App
