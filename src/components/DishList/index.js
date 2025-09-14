import {useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from 'react-modal'
import "./dishlist.css"

const DishList = (props) =>{
    const{items, onAddItem, userList, onRemoveItem} = props

    const[selectedDish, setSelectedDish] = useState(null)

    const[modalIsOpen, setModalIsOpen] = useState(false)

    const navigate = useNavigate()

    const onClickItem = (dish) =>{
        setSelectedDish(dish)
        setModalIsOpen(!modalIsOpen)
    }

    const closeModal = () =>{
        setModalIsOpen(!modalIsOpen)

    }

    const onClickIngredients = dish =>{
        navigate(`/ingredients/${dish.id}`)
    }

    const customStyles = {
        content: {
        top: "73%",
        left: "50%",
        right: "auto",
        bottom: "auto",
        marginRight: "-50%",
        transform: "translate(-50%, -50%)",
        width: "400px",
        height: "50%",
        borderRadius: "16px",
        padding: "10px",
        boxShadow: "0px 4px 12px rgba(0,0,0,0.2)",
        },
    };

    return(
        <ul className='items'>
            <h1>North Indian</h1>
            {items.map(each =>{
                const value = userList.some(e => e.id === each.id) ? "Remove" : "Add +"
            return( 
                <div key={each.id} className='each_item'>
                    <div style={{ width: "70%"}}>
                        <li style={{ fontWeight: "bold", display:"flex", alignItems:"center"}}>{each.name}{" "} <span className={each.type === "VEG" ? "veg-icon" : "nonveg-icon"}></span></li>
                        <li>{each.description}</li>
                        <li className='ingredients' onClick={() => onClickIngredients(each)}><p>Ingredients</p></li>
                    </div>
                    <li
                    className="image"
                    style={{ backgroundImage: `url(${each.image})` }}
                    onClick={() => onClickItem(each)}
                    >
                    <button
                        onClick={(e) => {
                        e.stopPropagation(); // prevents parent click
                        value === "Add +" ? onAddItem(each) : onRemoveItem(each);
                        }}
                    >
                        {value}
                    </button>
                    </li>
                </div>
            )})}
        <Modal isOpen={modalIsOpen} onRequestClose={closeModal} style={customStyles}>
        {selectedDish && (
          <div style={{ textAlign: "left" }}>
            <img
              src={selectedDish.image}
              alt={selectedDish.name}
              style={{
                width: "100%",
                height: "200px",
                borderRadius: "12px",
                marginBottom: "8px",
              }}
            />
            <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
                <h2 style={{ margin: "8px 0" }}>{selectedDish.name}</h2>
                <button
                style={{
                    marginTop: "16px",
                    backgroundColor: "#ff5722",
                    color: "white",
                    border: "none",
                    padding: "8px 16px",
                    borderRadius: "8px",
                    cursor: "pointer",
                }}
                onClick={() =>
                    userList.some((e) => e.id === selectedDish.id)
                    ? onRemoveItem(selectedDish)
                    : onAddItem(selectedDish)
                }
                >
                {userList.some((e) => e.id === selectedDish.id)
                    ? "Remove"
                    : "Add +"}
                </button>
            </div>
            <p style={{ color: "#555", marginBottom: "0px" }}><strong>North Indian</strong> {selectedDish.description}</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <p className='ingredients' onClick={() => onClickIngredients(selectedDish)}><p>Ingredients</p></p>
            <button
              style={{
                marginTop: "10px",
                background: "transparent",
                border: "1px solid #ccc",
                padding: "6px 12px",
                borderRadius: "6px",
                cursor: "pointer",
                height: "30px"
              }}
              onClick={closeModal}
            >
              Close
            </button>
            </div>
          </div>
        )}
      </Modal>
        </ul>
    )
}

export default DishList