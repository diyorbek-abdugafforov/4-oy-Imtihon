import {useEffect,useState} from "react"
import {Link,useParams} from "react-router-dom"
import {getPostById} from "../../api/api"
import Info from "../../companents/Info"
import RelaThings from "../../companents/RelaThings"
function PostDetails(){
  const {id}=useParams()
  const [post,setPost]=useState(null)
  const [related,setRelated]=useState([])
  const [yuklanmoqdaId,setYuklanmoqdaId]=useState(null)
  const [xato,setXato]=useState(false)
  const yuklanmoqda=yuklanmoqdaId!==id
  useEffect(()=>{
    window.scrollTo(0,0)
    let active=true
    getPostById(id)
      .then((data)=>{
        if(!active)return
        setPost(data.post)
        setRelated(data.related||[])
        setXato(false)
      })
      .catch(()=>{
        if(active)setXato(true)
      })
      .finally(()=>{
        if(active)setYuklanmoqdaId(id)
      })
    return ()=>{active=false}
  },[id])
  if(yuklanmoqda){
    return(
      <section className="post-info-section">
        <div className="post-info-container">
          <p className="status-text">Yuklanmoqda...</p>
        </div>
      </section>
    )
  }
  if(xato||!post){
    return(
      <section className="post-info-section">
        <div className="post-info-container">
          <Link to="/posts" className="back-to-posts"><span>←</span> Back to Posts</Link>
          <p className="status-text">Post topilmadi</p>
        </div>
      </section>
    )
  }
  return(
    <>
      <Info post={post}/>
      <RelaThings related={related}/>
    </>
  )
}
export default PostDetails
