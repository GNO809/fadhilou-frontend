import { createContext, useContext, useState, useEffect } from 'react'
import { getCart, addToCart, updateCartItem, removeCartItem, clearCart } from '../api/cart'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])
  const [cartTotal, setCartTotal] = useState(0)
  const [cartCount, setCartCount] = useState(0)
  const [loading, setLoading]     = useState(false)

  // Panier local (localStorage) pour invités
  const [localCart, setLocalCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fadhilou_cart') || '[]')
    } catch { return [] }
  })

  const token = localStorage.getItem('token')

  useEffect(() => {
    if (token) {
      fetchCart()
    } else {
      // Calcule total panier local
      const total = localCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const count = localCart.reduce((sum, item) => sum + item.quantity, 0)
      setCartItems(localCart)
      setCartTotal(total)
      setCartCount(count)
    }
  }, [token])

  useEffect(() => {
    if (!token) {
      localStorage.setItem('fadhilou_cart', JSON.stringify(localCart))
      const total = localCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
      const count = localCart.reduce((sum, item) => sum + item.quantity, 0)
      setCartItems(localCart)
      setCartTotal(total)
      setCartCount(count)
    }
  }, [localCart])

  const fetchCart = async () => {
    if (!token) return
    try {
      setLoading(true)
      const res = await getCart()
      setCartItems(res.data.items)
      setCartTotal(res.data.total)
      setCartCount(res.data.count)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const addItem = async (productId, quantity, size, color, productData) => {
    if (token) {
      try {
        await addToCart({ product_id: productId, quantity, size, color })
        await fetchCart()
        return { success: true }
      } catch (err) {
        return { success: false, message: err.response?.data?.message || 'Erreur' }
      }
    } else {
      // Panier local invité
      setLocalCart(prev => {
        const existing = prev.find(i =>
          i.product_id === productId && i.size === size && i.color === color
        )
        if (existing) {
          return prev.map(i =>
            i.product_id === productId && i.size === size && i.color === color
              ? { ...i, quantity: i.quantity + quantity }
              : i
          )
        }
        return [...prev, {
          id:         Date.now(),
          product_id: productId,
          quantity,
          size,
          color,
          price:      productData?.price || 0,
          product:    productData || { id: productId, name: 'Produit', price: 0 },
        }]
      })
      return { success: true }
    }
  }

  const updateItem = async (itemId, quantity) => {
    if (token) {
      try {
        await updateCartItem(itemId, { quantity })
        await fetchCart()
      } catch (err) { console.error(err) }
    } else {
      setLocalCart(prev =>
        prev.map(i => i.id === itemId ? { ...i, quantity } : i)
      )
    }
  }

  const removeItem = async (itemId) => {
    if (token) {
      try {
        await removeCartItem(itemId)
        await fetchCart()
      } catch (err) { console.error(err) }
    } else {
      setLocalCart(prev => prev.filter(i => i.id !== itemId))
    }
  }

  const emptyCart = async () => {
    if (token) {
      try {
        await clearCart()
      } catch (err) { console.error(err) }
    }
    setLocalCart([])
    localStorage.removeItem('fadhilou_cart')
    setCartItems([])
    setCartTotal(0)
    setCartCount(0)
  }

  return (
    <CartContext.Provider value={{
      cartItems, cartTotal, cartCount,
      loading, fetchCart, localCart,
      addItem, updateItem, removeItem, emptyCart,
      isGuest: !token,
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart doit être dans CartProvider')
  return context
}