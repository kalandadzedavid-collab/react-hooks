import { useNavigate } from "react-router-dom"

const Card = ({id, title}) => {

    const navigate = useNavigate()
  return (
   <>
   <h2 onClick={() => navigate(`/detail/${id}`)}>item name: {title}</h2>
   
   </>
  )
}

export default Card
