
import { useLocation } from "react-router"
import './Dashboar.css';


function Dashboard() {
  const location = useLocation();
  const { nombreUsuario } = location.state || { nombreUsuario: "Usuario" };

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <span className="bank-icon">🏦</span>
          <h2>Estebanquito</h2>
        </div>

          
          <nav className="menu">
  <a href="/dashboar" className="active">🏠 Dashboard</a>
 <Link to="/transacciones">💳 Transacciones</Link>
  <a href="#">💰 Préstamos</a>
  <a href="#">📊 Reportes</a>
</nav>

         
        <div className="user-info">
          <div className="avatar">{nombreUsuario.charAt(0).toUpperCase()}</div>
          <div>
            <p className="user-name">{nombreUsuario}</p>
            <p className="user-email">esteban.quito@example.com</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="main-header">
          <h1>Dashboard</h1>
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="profile"
            className="profile-pic"
          />
        </header>

        <section className="cards">
          <div className="card">
            <p>Saldo Actual</p>
            <h2>$25,480.50</h2>
            <span>Disponible para su uso</span>
          </div>
          <div className="card">
            <p>Detalles</p>
            <h3>Cuenta de ahorros</h3>
            <span>**** **** **** 1234</span>
          </div>
        </section>

        <section className="transactions">
          <div className="transactions-header">
            <h2>Transacciones recientes</h2>
            <a href="#">Ver todo</a>
          </div>
          <table>
            <thead>
              <tr>
                <th>Descripcion</th>
                <th>Fecha</th>
                <th>Valor</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>📺 Suscripcion de Netflix</td>
                <td>2024-07-22</td>
                <td className="negative">-$15.99</td>
              </tr>
              <tr>
                <td>💼 Deposito de salario</td>
                <td>2024-07-21</td>
                <td className="positive">+$3500.00</td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

export default Dashboard;