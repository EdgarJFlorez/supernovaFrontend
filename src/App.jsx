import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "./design-system/ui/Navbar";
import { useAuth } from "./context/AuthContext";
import "./styles/design-tokens.css";
import "./styles/components.css";

export default function App(){
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const handleLogout = ()=>{ logout(); navigate("/login",{replace:true}); };

  return (
    <div>
      <Navbar onLogout={handleLogout} user={user}/>
      <main><Outlet/></main>
    </div>
  );
}
