import React, { useState, useEffect } from "react";

function PizzaPedido() {
  const [pedido, setPedido] = useState(null);
  const [visible, setVisible] = useState(true);

  // 1. Cargar pedido después de 2 segundos
  useEffect(() => {
    const timer = setTimeout(() => {
      setPedido("pizzas");
    }, 2000);

    // Limpieza: si se desmonta antes de los 2s, se cancela el timer
    return () => clearTimeout(timer);
  }, []);

  // 2. Detectar actualización del componente
  useEffect(() => {
    if (pedido !== null) {
      console.log("El componente fue actualizado.");
    }
  }, [pedido]);

  // 3. Cancelar pedido y desmontar
  const cancelarPedido = () => {
    console.log("El pedido fue cancelado.");
    setVisible(false);
  };

  if (!visible) return null; // Simula desmontar el componente

  return (
    <div>
      <h2>Su pedido:</h2>
      <p>{pedido ? `- ${pedido}` : "Cargando pedido..."}</p>
      <button onClick={cancelarPedido}>Cancelar pedido</button>
    </div>
  );
}

export default PizzaPedido;
