import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FaSearch, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { dishes as mockDishes} from '../../data/mockDishes';
import DishList from '../DishList';
import MealTypes from '../MealTypes';
import './index.css'

const Home = () =>{
    const[dishes, setDishes] = useState(mockDishes)

  const[filteredDishes, setFilteredDishes] = useState(mockDishes)

  const[searchTerm, setSearchTerm] = useState("")

  const[selectedCategory, setSelectedCategory] = useState("")

  const[userList, setUserList] = useState([])

  useEffect(() =>{
    if(selectedCategory !== ""){
      const filteredOne = dishes.filter(each =>{
        if(each.mealType === selectedCategory){
          return each
        }
      })
      setFilteredDishes(filteredOne)
    }
  }, [selectedCategory])

  const onChangeCategory = category =>{
    setSelectedCategory(category)
  }

  const onAddItem = item =>{
    setUserList(prev => [...prev, item])
  }

  const onRemoveItem = item =>{
    setUserList(prev => 
      prev.filter(r => r.id !== item.id)
    )
  }

const onClickVeg = (value) => {
  if (value === true) {
    // filter only veg
    const filteredOne = dishes.filter((e) => e.type === "VEG" && e.mealType === selectedCategory);
    setFilteredDishes(filteredOne);
  } else {
    // reset to full list
    const filteredOne = dishes.filter((e) => e.mealType === selectedCategory);
    setFilteredDishes(filteredOne);
  }
};

const onClickNonVeg = (value) =>{
  if(value === true){
    const filteredOne = dishes.filter(e => e.type === "NON-VEG" && e.mealType === selectedCategory);
    setFilteredDishes(filteredOne)
  } else{
    const filteredOne = dishes.filter(e => e.mealType === selectedCategory);
    setFilteredDishes(filteredOne)
  }
}


  useEffect(() =>{
    if(searchTerm !==""){
      const searchedOne = filteredDishes.filter(each =>{
        if(each.name.toLowerCase().includes(searchTerm.toLowerCase())){
          return each
        }
      })

      setFilteredDishes(searchedOne)
    }else if(searchTerm === ""){
      setFilteredDishes(dishes)
    }
  },[searchTerm])

  const onChangeTerm = (e) =>{
    setSearchTerm(e.target.value)
  }

  const onClickArrow = () =>{
    setSearchTerm("")
  }

  return(
    <div className='main_container'>
        <div className='search_bar'>
            <FaArrowLeft onClick={onClickArrow}/>
            <input type='search' className='input_search' value={searchTerm} placeholder='search dish for your party...' onChange={onChangeTerm} />
            <FaSearch />
        </div>
      <MealTypes onSelectCategory={onChangeCategory} selectedCategory={selectedCategory} userList={userList} onClickVeg={onClickVeg} onClickNonVeg={onClickNonVeg}/>
      <DishList items={filteredDishes} userList={userList} onAddItem = {onAddItem} onRemoveItem={onRemoveItem}/>
      <div className='total_count'>
        <h1>Total Dish Selected {userList.length} </h1>
        <FaArrowRight />
      </div>
      <button className='continue'>continue</button>
    </div>
  )
}

export default Home