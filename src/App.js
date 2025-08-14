import dress1 from './assets/dress1.jpg';
import dress2 from './assets/dress2.jpg';
import dress3 from './assets/dress3.jpg';
import dress4 from './assets/dress4.jpg';
import dress5 from './assets/dress5.jpg';
import dress6 from './assets/dress6.jpg';
import './App.css';
import Header from './components/Header';
import ProductsList from './components/ProductsList';
import { useState } from 'react';
import Cartlist from './components/CartList';


function App() {
  const [product, setProduct] = useState([
    {
      name: 'Stylish Formal Shirt',
      price: 2000,
      image: dress1,
      category: "Women dress",
      seller: "AMZ Seller Ghz"
    },
    {
      name: "Knee slit skirt",
      price: 3000,
      image: dress2,
      category: "Women dress",
      seller: "AMZ Seller Ghz"
    },
    {
      name: "Office Wear Shirt",
      price: 2500,
      image: dress3,
      category: "Women dress",
      seller: "AMZ Seller Ghz"
    },
    {
      name: "Formal shirt Women",
      price: 1500,
      image: dress4,
      category: "Women dress",
      seller: "AMZ Seller Ghz"
    },
    {
      name: "Regular Wear Shirt",
      price: 900,
      image: dress5,
      category: "Women dress",
      seller: "AMZ Seller Ghz"
    },
    {
      name: "Party Wear Slitdress",
      price: 1678,
      image: dress6,
      category: "Women dress",
      seller: "AMZ Seller Ghz"
    },

  ])

  const [cart, setCart] = useState([])
  const[showCart,setShowCart]= useState(false)
   
  function handleShowCart(value){
    setShowCart(value);
  }

  function handleQuantityChange(index, delta) {
    const updatedCart = cart.flatMap((item, i) => {
      if (i === index) {
        const newQuantity = item.quantity + delta;

        if (newQuantity <= 0) {
          return [];
        }

        return { ...item, quantity: newQuantity };
      }

      return item;
    });

    setCart(updatedCart);
  }
function handleClick(data) {
  const existingItemIndex = cart.findIndex((item) => item.name === data.name);

  if (existingItemIndex !== -1) {
    const updatedNewCart = cart.map((item, index) => {
      if (index === existingItemIndex) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });

    setCart(updatedNewCart);
  } else {
    setCart([...cart, { ...data, quantity: 1 }]);
  }
}


  return (
    <div>
      <Header count= {cart.reduce((total,item)=>total+item.quantity,0)} handleShowCart={handleShowCart}></Header>
      {showCart?
      <Cartlist cartlist={cart}  onQuantityChange={handleQuantityChange}></Cartlist>:
      <ProductsList productlist={product} handleClick={handleClick}></ProductsList>
      }
    </div>
  );
}

export default App;
