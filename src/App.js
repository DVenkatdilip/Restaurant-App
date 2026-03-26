import {useState, useEffect} from 'react'
import './App.css'

const dishesApiUrl =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

const App = () => {
  const [menuList, setMenuList] = useState([])
  const [restaurantName, setRestaurantName] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [cartCount, setCartCount] = useState(0)
  const [quantities, setQuantities] = useState({})

  useEffect(() => {
    const getDishes = async () => {
      const response = await fetch(dishesApiUrl)
      const data = await response.json()

      setRestaurantName(data[0].restaurant_name)
      setMenuList(data[0].table_menu_list)
    }

    getDishes()
  }, [])

  const increment = id => {
    const current = quantities[id] || 0
    const newQty = current + 1

    setQuantities({...quantities, [id]: newQty})
    setCartCount(cartCount + 1)
  }

  const decrement = id => {
    const current = quantities[id] || 0

    if (current > 0) {
      const newQty = current - 1
      setQuantities({...quantities, [id]: newQty})
      setCartCount(cartCount - 1)
    }
  }

  const activeCategory = menuList[activeIndex]

  return (
    <div>
      {/* Header */}
      <div>
        <h1>{restaurantName}</h1>
        <p>My Orders</p>
        <p>{cartCount}</p>
      </div>

      {/* Category Tabs */}
      <div>
        {menuList.map((each, index) => (
          <button
            key={each.menu_category_id}
            onClick={() => setActiveIndex(index)}
          >
            {each.menu_category}
          </button>
        ))}
      </div>

      {/* Dish List */}
      <div>
        {activeCategory &&
          activeCategory.category_dishes.map(dish => {
            const qty = quantities[dish.dish_id] || 0

            return (
              <div key={dish.dish_id}>
                <h1>{dish.dish_name}</h1>

                <p>
                  {dish.dish_currency} {dish.dish_price}
                </p>

                <p>{dish.dish_description}</p>

                <p>{dish.dish_calories} calories</p>

                <img src={dish.dish_image} alt={dish.dish_name} width="150" />

                {!dish.dish_Availability && <p>Not available</p>}

                {dish.addonCat.length > 0 && <p>Customizations available</p>}

                {dish.dish_Availability && (
                  <div>
                    <button onClick={() => decrement(dish.dish_id)}>-</button>

                    <p>{qty}</p>

                    <button onClick={() => increment(dish.dish_id)}>+</button>
                  </div>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}

export default App
