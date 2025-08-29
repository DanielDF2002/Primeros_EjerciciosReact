import "./Card.css";

const Card = ({ imageUrl, title, description }) => {
  return (
    <button>
    <div className="card">
      <h2>{title}</h2>
      {imageUrl && <img src={imageUrl} alt={title} className="card-image" />}
      {description && <p>{description}</p>}
    </div>
    </button>
  );
};

export default Card;
