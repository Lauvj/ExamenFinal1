import React from 'react';
import './Transacciones.css'; // Asegúrate de que esta sea la ruta correcta

// Datos de ejemplo actualizados para incluir 'Type' y el icono de la imagen
const transacciones = [
  { id: 1, descripcion: 'Netflix Subscription', type: 'WITHDRAWAL', fecha: '2024-07-22', monto: -15.99, iconClass: 'withdrawal-icon', icon: '⬇️' },
  { id: 2, descripcion: 'Salary Deposit', type: 'DEPOSIT', fecha: '2024-07-21', monto: 3500.00, iconClass: 'deposit-icon', icon: '⬆️' },
  { id: 3, descripcion: 'Transfer to Jane Doe', type: 'TRANSFER', fecha: '2024-07-20', monto: -250.00, iconClass: 'transfer-icon', icon: '↗️' },
  { id: 4, descripcion: 'Grocery Shopping', type: 'WITHDRAWAL', fecha: '2024-07-19', monto: -125.50, iconClass: 'withdrawal-icon', icon: '⬇️' },
];

function Transacciones() {
  
  const formatAmount = (monto) => {
    const sign = monto >= 0 ? '+' : ''; // La imagen muestra '+' solo para depósitos
    const absMonto = Math.abs(monto).toFixed(2);
    return `${sign}$${absMonto}`;
  };

  return (
    // Ya no usamos el contenedor de página completa, solo el contenido.
    <> 
      {/* HEADER SIMULADO - En la aplicación real, esto se movería al Layout o se combinaría */}
      <header className="main-header"> 
        <h1>Transactions</h1>
        {/* Esto simula la foto de perfil en la esquina superior derecha */}
        <img
          src="https://randomuser.me/api/portraits/men/32.jpg"
          alt="profile"
          className="profile-pic"
        />
      </header>

      {/* Botones de Acción */}
      <div className="action-buttons">
        <button className="btn btn-primary">
          <span role="img" aria-label="deposit">➕</span> New Deposit
        </button>
        <button className="btn btn-secondary">
          <span role="img" aria-label="withdrawal">➖</span> New Withdrawal
        </button>
        <button className="btn btn-secondary">
          <span role="img" aria-label="transfer">↗️</span> New Transfer
        </button>
      </div>

      {/* Contenedor de la Tabla */}
      <div className="transactions-table-container">
        <table className="transactions-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Type</th> {/* Nueva Columna */}
              <th>Date</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transacciones.map((t) => (
              <tr key={t.id}>
                <td className="transaction-description">
                  {/* Icono con fondo */}
                  <span className={`transaction-icon ${t.iconClass}`}>
                    {t.icon}
                  </span>
                  {t.descripcion}
                </td>
                <td className="transaction-type">{t.type}</td> {/* Valor de Type */}
                <td>{t.fecha}</td>
                <td className={t.monto < 0 ? 'negative' : 'positive'}>
                  {formatAmount(t.monto)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Transacciones;