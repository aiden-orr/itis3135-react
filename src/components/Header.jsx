import { Link } from "react-router-dom";

function Header() {
    return (
        <header>
            <h1>Aiden Orr's Anabolic Orangutan | ITIS3135</h1>

            <nav aria-label="Primary Navigation">
                <Link to="/">Home</Link>{" | "}
                <Link to="/contract">Contract</Link>{" | "}
                <Link to="/introduction">Introduction</Link>{" | "}
                <Link to="/about">About</Link>
            </nav>

            <nav aria-label="Secondary Navigation">
                <a href="https://aiden-orr.github.io/itis3135/hobby/index.html">
                    Hobby
                </a>{" | "}
                <a href="https://aiden-orr.github.io/itis3135/anabolicorangutan/">
                    Anabolic Orangutan Fitness Co.
                </a>
            </nav>
        </header>
    );
}

export default Header;