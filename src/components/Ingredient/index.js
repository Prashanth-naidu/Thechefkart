import { useParams, Link } from "react-router-dom";
import { dishes as mockDishes } from "../../data/mockDishes";

import "./ingredient.css"

const Ingredients = () => {
  const { id } = useParams();

  const dish = mockDishes.find((e) => e.id.toString() === id);

  if (!dish) {
    return (
      <div>
        <p>Dish not found</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  const { name, description, image, ingredients } = dish;

  return (
    <div className="ingredient_list">
      <nav className="nav_container">
        <Link to="/" style={{ textDecoration: "none", marginRight: "10px"}}>⬅</Link>
        <strong>Ingredient List</strong>
      </nav>
      <hr />
      <div className="dish">
        <div className="dist_details">
          <>
            <p style={{fontWeight : "bold"}}>{name}</p>
            <p>{description}</p>
          </>
          <p style={{fontWeight : "bold"}}>Ingredients</p>
          <p>For 2 people</p>
        </div>
        <img style={{width : "200px", height : "200px"}} src="https://media.istockphoto.com/id/2164350989/photo/fresh-vegetables.webp?a=1&b=1&s=612x612&w=0&k=20&c=t8SiP9pQXOzBz5JGkHOFMMmkpxjACNl4IlO2uODnTZw=" alt={name} />
      </div>
      <hr />
      <ul className="vegetables_list">
        {ingredients.map((e, index) => (
          <li key={index}>
            <p>{e.name}</p> 
            <p style={{color: "#6D6664"}}>{e.quantity}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Ingredients;
