import { createContext, useState } from "react";

// 1 - On crée le contexte, vide au départ, avec createContext
export const ShopContext = createContext()

// 2 - On vient créer le "Provider" ou fournisseur du contexte
// On entourera les éléments auxquels on veut partager les données du provider 
export const ShopContextProvider = ({ children }) => {
    const [products, setProducts] = useState([])
    const [cart, setCart] = useState(localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : []) 

    let totalPrice = cart.reduce((sum, item) => 
        sum + item.price, 0
    )

    console.log(totalPrice)
    console.log(cart)

    // Fonction d'ajout au panier -> on vérifie si le produit à ajouter est déjà ou pas dans le panier 
    // Si oui on ajoute +1 à la quantité (qty) sinon on ajoute simplement le produit
    function addToCart(product) {   
        // On vient vérifier si le produit n'est pas dans le tableau sio c'est le cas on return true
        let boolArray = cart.map(item => {
        return (item.id === product.id) ? true : false})

            // On modifie le state du cart selon si le produit est déjà, ou pas, dans le panier
        setCart((prev) => {
                if (boolArray.includes(true)) {
                    return prev.map(item => (item.id === product.id) ? { ... item, qty: item.qty + 1 } : item )
                } else {
                    return [ ... prev, { ... product, qty : 1 }]
                }   
            }
        )
    }

    // // On vient vérifier la qty, -1 ou on supprime le produit selon
    function deleteFromCart(product) {
        let newCart = cart.filter((item) => item.id != product.id )
        setCart(newCart)
    }

    let values = {
        products, setProducts, 
        cart, setCart, addToCart, deleteFromCart,
        totalPrice
    }

    return <ShopContext.Provider value={values}>{ children }</ShopContext.Provider>
}

