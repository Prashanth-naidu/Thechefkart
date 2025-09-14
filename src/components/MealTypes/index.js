import { useEffect, useState } from "react";
import './index.css'

const MealTypes = (props) =>{
    const{onSelectCategory, selectedCategory, userList, onClickVeg, onClickNonVeg} = props

    const [greenActive, setGreenActive] = useState(false);
    const [redActive, setRedActive] = useState(false);

    const category = selectedCategory !== "";

    const clickedVeg = () => {
        const newValue = !greenActive;   
        setGreenActive(newValue);
        onClickVeg(newValue);     
        setRedActive(false)       
    };

    const clickedNonVeg = () =>{
        const newValue = !redActive;
        setRedActive(newValue);
        onClickNonVeg(newValue);
        setGreenActive(false)
    }

    const categoryCounts = userList.reduce((acc, item) => {
        acc[item.mealType] = (acc[item.mealType] || 0) + 1;
        return acc;
    }, {});

    const onChangeCategory = (e) =>{
        onSelectCategory(e.target.value)
        setGreenActive(false);
        onClickVeg(false);
        setRedActive(false);
        onClickNonVeg(false);
    }

    return(
        <div className="category_container">
            <ul className="category_list">
                <li><button className={`category_btn ${selectedCategory === "STARTER" ? "active_category" : ""}`} onClick={onChangeCategory} value="STARTER">Starter {categoryCounts["STARTER"] || 0}/8</button></li>
                <li><button className={`category_btn ${selectedCategory === "MAIN COURSE" ? "active_category" : ""}`} onClick={onChangeCategory} value="MAIN COURSE">Main Course {categoryCounts["MAIN COURSE"]||0}/8</button></li>
                <li><button className={`category_btn ${selectedCategory === "DESSERT" ? "active_category" : ""}`} onClick={onChangeCategory} value="DESSERT">Dessert {categoryCounts["DESSERT"]||0}/8</button></li>
                <li><button className={`category_btn ${selectedCategory === "SIDES" ? "active_category" : ""}`} onClick={onChangeCategory} value="SIDES">Sides {categoryCounts["SIDES"]||0}/8</button></li>
            </ul>
            { category && 
                (
                <div className="itemCount_filter">
                    <p>{selectedCategory} Selected ({categoryCounts[selectedCategory] || 0})</p>
                
                    <div style={{ display: "flex", gap: "20px" }}>
                        <button
                            onClick={clickedVeg}
                            style={{
                            width: "60px",
                            height: "25px",
                            borderRadius: "30px",
                            border: "2px solid green",
                            backgroundColor: greenActive ? "green" : "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: greenActive ? "flex-end" : "flex-start",
                            padding: "3px",
                            }}
                        >
                            <div
                            style={{
                                width: "15px",
                                height: "15px",
                                borderRadius: "50%",
                                backgroundColor: greenActive ? "white" : "green",
                            }}
                            ></div>
                        </button>

                        {/* Red Button */}
                        <button
                            onClick={clickedNonVeg}
                            style={{
                            width: "60px",
                            height: "25px",
                            borderRadius: "30px",
                            border: "2px solid red",
                            backgroundColor: redActive ? "red" : "white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: redActive ? "flex-end" : "flex-start",
                            padding: "3px",
                            }}
                        >
                            <div
                            style={{
                                width: "15px",
                                height: "15px",
                                borderRadius: "50%",
                                backgroundColor: redActive ? "white" : "red",
                            }}
                            ></div>
                        </button>
                        </div>
                    </div>
                )
            
  
            }
        </div>
    )
}

export default MealTypes