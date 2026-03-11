import "./Navabar.css"

function Navbar(){
    return(
        <nav>
            <h2>GymFit</h2>

            <ul>
                <li>Home</li>
                <li>Programs</li>
                <li>Trainers</li>
                <li>Pricing</li>
                <li>Contact</li>
            </ul>

            <div className="nav-buttons">
                <button>Login</button>
                <button>join Now</button>
            </div>
        </nav>
    );
}

export default Navbar;