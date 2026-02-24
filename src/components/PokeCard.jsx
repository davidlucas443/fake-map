export default function PokeCard({ image, nome, type }) {
  return (
    <>
      <img src={image} alt={nome} />
      <h3>{nome}</h3>
      <p>{type}</p>
    </>
  );
}
