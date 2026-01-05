import '../styles/Navbar.css';

function Navbar() {
    return (
        <nav>
            <h1>Workout App</h1>
            <div className="nav-links">
                <a href="/">Home</a>
                <a href="/workouts">Workouts</a>
                <a href="/about">About</a>
            </div>
        </nav>
    );
}

export default Navbar;