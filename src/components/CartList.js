import '../App.css';

function Cartlist({ cartlist, onQuantityChange }) {
    return (
        <div className="cart-container">
            {cartlist.map((cartItem, cartIndex) => {
                return (
                    <div className="cart-row" key={cartIndex}>
                        <div className="cart-item-image-container">
                            <img src={cartItem.image} alt={cartItem.name} className="cart-item-image" />
                        </div>
                        <div className="cart-item-details">
                            <h3 className="cart-item-name">{cartItem.name}</h3>
                            <p className="cart-item-category">{cartItem.category}</p>
                            <p className="cart-item-seller">Seller: {cartItem.seller}</p>
                        </div>
                        <div className="cart-item-quantity">
                            <button className="quantity-btn" onClick={() => onQuantityChange(cartIndex, -1)}> - </button>
                            <span>{cartItem.quantity}</span>
                            <button className="quantity-btn" onClick={() => onQuantityChange(cartIndex, 1)}> + </button>
                        </div>
                        <div className="cart-item-price">
                            Rs. {cartItem.price * cartItem.quantity}
                        </div>
                    </div>
                );
            })}
            <div className="cart-total">
                <h3>Total: Rs. {
                    cartlist
                        .map(item => item.price * item.quantity)
                        .reduce((total, value) => total + value, 0)
                }</h3>
            </div>
        </div>
    );
}

export default Cartlist;