import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div className="navbar">
      <h2>WorkStudy</h2>

      <div>
        <button onClick={() => navigate("/student")}>Dashboard</button>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;