import React from "react";
import './Header.css';
import headerlogo from '../assets/headerlogo.jpg';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

function Header(props) {
  return (
    <div className="flex Nestify-app">
      <div> 
        <img className='header-pointer' src={headerlogo} onClick={() => props.handleShowCart(false)} />
      </div>
      <div className='cart-pointer' onClick={() => props.handleShowCart(true)}>
        <div className="cart-icon" >
          <ShoppingCartIcon style={{ fontSize: 18 }} />
        </div>
        <div className="cart-count">
          <sup>{props.count}</sup>
        </div>
        <div className="cart-text">
          Cart
        </div>
      </div>
    </div>
  );
}

export default Header;
