function About() {
    return (
        <main>
            <h2>About</h2>

            <img
                src={`${import.meta.env.BASE_URL}images/dog.jpeg`}
                alt="dog photo"
            />

            <p>
                This site is built in part to demonstrate work completed for
                ITIS 3135 - Front-End Web Application Development at UNC Charlotte
                in sections taught by Mr. von Briesen. The course gives students
                practical experience creating and maintaining front-end websites
                and web applications.
            </p>

            <p>
                Throughout the course, students build several different websites
                while learning development tools, coding practices, validation,
                version control, file management, and web design principles.
                Additional information about the course can be found on the{" "}
                <a href="https://divonbriesen.github.io/teaching/itis3135/">
                    ITIS 3135 course website
                </a>.
            </p>

            <h3>Tools Used in This Course</h3>

            <ul>
                <li>VS Code</li>
                <li>Emmet within VS Code</li>
                <li>SFTP using FileZilla</li>
                <li>Git using GitHub Desktop and GitHub.com</li>
                <li>Various browser development tools</li>
                <li>The Accumulus Validator</li>
            </ul>

            <h3>Sites and Projects</h3>

            <p>
                The course includes several different websites and projects that
                demonstrate different areas of front-end web development.
            </p>

            <ul>
                <li>
                    <a href="https://aiden-orr.github.io/">
                        Personal Home Portfolio
                    </a>
                </li>

                <li>
                    <a href="https://aiden-orr.github.io/itis3135/">
                        ITIS 3135 Course Site
                    </a>
                </li>

                <li>
                    <a href="https://aiden-orr.github.io/aidenorrdesignco.com/">
                        Aiden Orr Design Co.
                    </a>
                </li>

                <li>
                    <a href="https://aiden-orr.github.io/itis3135/stuff/BeARs%20RaNkING%3A.HTM">
                        A deliberately poorly designed "Crappy" page
                    </a>
                </li>

                <li>A whimsical product company website</li>
                <li>A student, colleague, and peer management tool</li>
                <li>A client project website</li>
            </ul>
        </main>
    );
}

export default About;