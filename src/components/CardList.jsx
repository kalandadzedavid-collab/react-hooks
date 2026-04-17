import Card from "./Card";
import { useFetch } from "../hooks/useFetch";

const URL = "https://jsonplaceholder.typicode.com/posts";

const CardList = () => {
 
const {posts, isLoading, error} = useFetch(URL)

  return (
    <>

        {isLoading && <h2>loading</h2>}
        {error && <h2>{error}</h2>}

      <div>
        {posts.map((item) => {
          return <Card title={item.title} id={item.id} key={item.id} />;
        })}
      </div>
    </>
  );
};

export default CardList;
