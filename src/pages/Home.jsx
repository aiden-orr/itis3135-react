function Home() {
    return (
        <main>
            <h2>ITIS 3135 Home</h2>

            <p>
                Welcome to my ITIS 3135 Front-End Web Application
                Development course site.
            </p>

            <figure>
                <img
                    src={`${import.meta.env.BASE_URL}images/aiden-orr.jpeg`}
                    alt="Aiden Orr"
                />
                <figcaption>Aiden Orr</figcaption>
            </figure>
        </main>
    );
}

export default Home;