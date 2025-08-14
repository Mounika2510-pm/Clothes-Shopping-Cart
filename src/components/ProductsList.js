import '../App.css';


function ProductsList({productlist,handleClick}){
   
    return (
        <div className="product-container">
          {productlist.map((productItem, productIndex) => {
            return (
              <div className="product-card" key={productIndex}>
                <div className="product-item">
                  <h2>{productItem.name}</h2>
                  <img src={productItem.image} alt={productItem.name} />
                  <p>Price: {productItem.price}</p>
                  <p>Category: {productItem.category}</p>
                  <p>Seller: {productItem.seller}</p>
                <button className='pointer'onClick={()=>handleClick(productItem)}>Add To Cart</button>
                </div>
              </div>
            );
          })}
        </div>
      );
    } 
export default ProductsList;

