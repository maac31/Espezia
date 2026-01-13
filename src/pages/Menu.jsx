import { useState } from "react";
import { Link } from "react-router-dom";
import { menuData } from "../data/menuData";
import { useReveal } from "../hooks/useReveal";
import { useCart } from "../context/CartContext";
import "../styles/menu.css";

function Menu() {
  const [category, setCategory] = useState("bebidas");
  const [showCartMobile, setShowCartMobile] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    address: "",
  });

  const {
    cart,
    addToCart,
    updateQuantity,
    removeFromCart,
    total,
  } = useCart();

  useReveal([category]);

  const filtered = menuData.filter(
    (item) => item.category === category
  );

  /* ==========================
     ENVÍO FINAL A WHATSAPP
  ========================== */
  const sendWhatsApp = () => {
    if (cart.length === 0) return;

    let message = `🧾 *Nuevo pedido*\n\n`;
    message += `👤 *Nombre:* ${customer.name}\n`;
    message += `📍 *Dirección:* ${customer.address}\n\n`;
    message += `🛒 *Orden:*\n`;

    cart.forEach((item) => {
      message += `• ${item.quantity} x ${item.name} - $${(
        item.price * item.quantity
      ).toLocaleString("es-CO")}\n`;
    });

    message += `\n💰 *Total:* $${total.toLocaleString("es-CO")}`;

    const phone = "573124147265";
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
    setShowCheckout(false);
  };

  return (
    <main className="menu">
      {/* HERO */}
      <section className="menu-hero">
        <div className="container">
          <h1>Menú</h1>
          <p>Selecciona y arma tu pedido</p>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section className="menu-categories">
        <div className="container categories-list">
          {["bebidas", "comida", "cafe"].map((cat) => (
            <button
              key={cat}
              className={category === cat ? "active" : ""}
              onClick={() => setCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </section>

      {/* LAYOUT PRINCIPAL */}
      <section className="menu-layout container">
        {/* PRODUCTOS */}
        <div className="menu-products">
          <div className="products-grid">
            {filtered.map((item) => (
              <article className="product-card" key={item.id}>
                <Link to={`/menu/${item.id}`} className="product-link">
                  <img src={item.image} alt={item.name} />
                  <h3>{item.name}</h3>
                </Link>

                <p className="price">
                  ${item.price.toLocaleString("es-CO")}
                </p>

                <button
                  className="add-cart-btn"
                  onClick={() => addToCart(item)}
                >
                  Agregar
                </button>
              </article>
            ))}
          </div>
        </div>

        {/* 🛒 CARRITO DESKTOP */}
        <aside className="cart-sidebar">
          <h3>🛒 Tu pedido</h3>

          {cart.length === 0 ? (
            <p className="empty-cart">Aún no agregas productos</p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <span className="cart-name">{item.name}</span>

                  <div className="qty-controls">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity - 1
                        )
                      }
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <span className="cart-price">
                    ${(item.price * item.quantity).toLocaleString(
                      "es-CO"
                    )}
                  </span>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}

              <div className="cart-total">
                Total: ${total.toLocaleString("es-CO")}
              </div>

              <button
                className="whatsapp-btn"
                onClick={() => setShowCheckout(true)}
              >
                Enviar pedido
              </button>
            </>
          )}
        </aside>
      </section>

      {/* BOTÓN FLOTANTE MOBILE */}
      <button
        className="floating-cart-btn"
        onClick={() => setShowCartMobile(true)}
      >
        🛒 ({cart.length})
      </button>

      {/* 🛒 CARRITO MOBILE */}
      {showCartMobile && (
        <div
          className="cart-mobile-overlay"
          onClick={() => setShowCartMobile(false)}
        >
          <div
            className="cart-mobile"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Tu pedido</h3>

            {cart.length === 0 ? (
              <p className="empty-cart">
                Aún no agregas productos
              </p>
            ) : (
              <>
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <span className="cart-name">
                      {item.name}
                    </span>

                    <div className="qty-controls">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1
                          )
                        }
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1
                          )
                        }
                      >
                        +
                      </button>
                    </div>

                    <span className="cart-price">
                      ${(item.price * item.quantity).toLocaleString(
                        "es-CO"
                      )}
                    </span>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        removeFromCart(item.id)
                      }
                    >
                      ✕
                    </button>
                  </div>
                ))}

                <strong>
                  Total: ${total.toLocaleString("es-CO")}
                </strong>

                <button
                  className="whatsapp-btn"
                  onClick={() => {
                    setShowCartMobile(false);
                    setShowCheckout(true);
                  }}
                >
                  Continuar
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ✅ MODAL CHECKOUT */}
      {showCheckout && (
        <div className="checkout-overlay">
          <div className="checkout-modal">
            <h2>Confirmar pedido</h2>

            <input
              type="text"
              placeholder="Nombre completo"
              value={customer.name}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  name: e.target.value,
                })
              }
            />

            <input
              type="text"
              placeholder="Dirección"
              value={customer.address}
              onChange={(e) =>
                setCustomer({
                  ...customer,
                  address: e.target.value,
                })
              }
            />

            <div className="checkout-summary">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="checkout-item"
                >
                  <span>
                    {item.quantity} x {item.name}
                  </span>
                  <span>
                    ${(item.price * item.quantity).toLocaleString(
                      "es-CO"
                    )}
                  </span>
                </div>
              ))}

              <strong>
                Total: ${total.toLocaleString("es-CO")}
              </strong>
            </div>

            <div className="checkout-actions">
              <button
                className="cancel-btn"
                onClick={() => setShowCheckout(false)}
              >
                Cancelar
              </button>

              <button
                className="confirm-btn"
                disabled={
                  !customer.name || !customer.address
                }
                onClick={sendWhatsApp}
              >
                Confirmar y enviar
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default Menu;
