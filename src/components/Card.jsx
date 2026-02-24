import './Card.css';

function Card({ title, src, description, price, category }) {
  return (
    <article className="card">
      <img className="card-image" src={src} alt={title} />
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-description">{description}</p>
        <p className="card-price">R$ {price}</p>
        <p className="card-category">{category}</p>
      </div>
    </article>
  );
}
export default Card;