function Introduction() {
    return (
        <main>
            <h2>Introduction</h2>
            <h6>Aiden "Moo" Orr | Anabolic Orangutan</h6>

            <h3>Aiden Orr</h3>

            <figure>
                <img
                    src={`${import.meta.env.BASE_URL}images/aiden-orr.jpeg`}
                    alt="Photo of Aiden Orr"
                />
                <figcaption>Aiden Orr</figcaption>
            </figure>

            <p>
                Hello! My name is Aiden Orr. I am a Computer Science student at
                UNC Charlotte concentrating in Data Science with a minor in Mathematics.
            </p>

            <ul>
                <li>
                    <strong>Personal Background:</strong> I am from the Charlotte, North Carolina area.
                </li>

                <li>
                    <strong>Academic Background:</strong>{" "}
                    I am pursuing a Bachelor of Science in Computer Science with a
                    concentration in Data Science and a minor in Mathematics.
                </li>

                <li>
                    <strong>Professional Background:</strong>{" "}
                    I have experience working in fulfillment and inventory management
                    and am interested in pursuing a career in data and software development.
                </li>

                <li>
                    <strong>Primary Work Computer:</strong>{" "}
                    MacBook running macOS.
                </li>

                <li>
                    <strong>Primary Work Location:</strong>{" "}
                    Charlotte, North Carolina.
                </li>

                <li>
                    <strong>Alternate Computer:</strong>{" "}
                    Windows PC.
                </li>

                <li>
                    <strong>Courses I'm taking and why:</strong>

                    <ol>
                        <li>
                            <strong>ITIS 3135 - Front-End Web Application Development:</strong>{" "}
                            To learn web development.
                        </li>

                        <li>
                            <strong>ITCS 3153 - Introduction to Artificial Intelligence:</strong>{" "}
                            To learn about AI.
                        </li>

                        <li>
                            <strong>ITCS 3156 - Introduction to Machine Learning:</strong>{" "}
                            To learn machine learning.
                        </li>

                        <li>
                            <strong>MATH 3180 - Predictive Analytics:</strong>{" "}
                            To improve my data analysis skills.
                        </li>

                        <li>
                            <strong>ITSC 4155 - Software Development Projects:</strong>{" "}
                            To gain software development experience.
                        </li>
                    </ol>
                </li>

                <li>
                    <strong>Something Interesting About Me:</strong>{" "}
                    I enjoy playing golf and working on programming projects.
                </li>
            </ul>

            <blockquote>
                <p><em>"Strong code, stronger results."</em></p>
                <p>- Aiden Orr</p>
            </blockquote>
        </main>
    );
}

export default Introduction;