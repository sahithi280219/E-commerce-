import {useState} from "react";
import products from "./products";


function App(){

const [cart,setCart]=useState([]);


function addCart(product){

setCart([...cart,product]);

}


return(

<div>

<h1>🛒 ShopSphere</h1>


<h2>
Products
</h2>


<div className="container">


{
products.map((product)=>(

<div className="card">


<h3>
{product.name}
</h3>


<p>
₹{product.price}
</p>


<p>
{product.category}
</p>


<button 
onClick={()=>addCart(product)}
>
Add Cart
</button>


</div>

))
}


</div>


<h2>
Cart : {cart.length}
</h2>


</div>

)

}


export default App;