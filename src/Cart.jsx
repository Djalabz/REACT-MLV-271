import { useContext } from "react"
import { ShopContext } from "./context/ShopContext";

function Cart() {
    let { cart, totalPrice, deleteFromCart } = useContext(ShopContext)
    
    return ( <>
        <h1>Page de panier</h1>
    
        {cart && cart.map((item) => (
            <div key={item.id}>
                <h2>{item.title}</h2>
                <img src={item.image} alt={item.title} />
                <h3>{item.price}</h3>
                <button onClick={() => deleteFromCart(item)}>Supprimer du panier</button>
            </div>
        )) }

        <div>
            <h1>Total TTC : {totalPrice} Euros</h1>
        </div>

    </> );
}

export default Cart;