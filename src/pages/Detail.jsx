import { useParams } from "react-router-dom"
import { useFetch } from "../hooks/useFetch"

const URL = "https://jsonplaceholder.typicode.com/posts/";

const Detail = () => {

const {id} = useParams()

 const {posts} = useFetch(`${URL}${id}`)

  return (
   <>
   
   <h2>details page: {posts.title}</h2>
   <h2>{posts.body}</h2>

   </>
  )
}

export default Detail
