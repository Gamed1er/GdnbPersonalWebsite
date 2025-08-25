import style from './post.module.css'

function App({id, title, description, image, views}){
    return(
        <a href="/post">
            <div className={style.post}>
                <img className={style.postImage} src={image} alt={title}/>
                <div className={style.postText}>
                    <h1>{title}</h1>
                    <h2>{description}</h2>
                    <div className={style.under}>
                        <hr />
                        <h2>該貼文有 {views} 個人瀏覽過</h2>
                    </div>
                </div>
            </div>
        </a>
    )
}

export default App;
