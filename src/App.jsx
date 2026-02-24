// import Card from "./components/Card";
import { useEffect, useState } from "react";
import PokeCard from "./components/PokeCard";

function App() {
  const [data, setData] = useState({});
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon/ditto")
      .then((response) => response.json())
      .then((data) => {
        setData(data);
        setName(data.name);
        setImage(data.sprites.front_default);
      });
  }, []);

  return (
    <>
      <h1>Items:</h1>
      <PokeCard
        nome={ name}
        image={image}
        // type={data.types ? data.types[0].type.name : "Unknown"}
        // type={data.types[0].type.name}
      />
{/*       
      <Card
        title={data.title}
        src={data.image}
        description={data.description}
        price={data.price}
        category={data.category}
      /> */}
    </>
  );
}
export default App;
