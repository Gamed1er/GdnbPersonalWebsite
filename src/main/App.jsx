import Cover from './Cover.jsx'
import NewVideo from "./NewVideo.jsx";


function App(){
    return(
        <>
            <Cover/>
            <NewVideo title = "Macro 可以放入更多變數 !【資料包教學 #6】" description = "來學學 Macro 吧 !" url="https://www.youtube.com/embed/a8mjFDH2PR0"/>
            <NewVideo title = "學會述詞讓你成為偵測大師!【資料包教學 #5】" description = "來學學述詞吧" url="https://www.youtube.com/embed/JuaSKwIIM-4"/>
        </>
    )
}

export default App;