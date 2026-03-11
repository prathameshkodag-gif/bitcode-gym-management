import gymabout from "../images/gym-about.jpg"
import "./About.css"

function About(){
    return(
        <section className="about-section container py-5">
            <div className="row align-items-center">
                
                <div className="col-md-6">
                    <img src={gymabout} alt="gym training" className="img-fluid about-img"/>
                </div>

                <div className="col-md-6">
                    <h2 className="mb-4">About Our Gym</h2>
                    <p>We provide a modern fitness environment designed to help you achieve your fitness
                        goals. Our professional Trainers guide you through Personalized Workout programs. </p>

                        <ul className="about-list">
                            <li>Certified Professional Trainers</li>
                            <li>Modern fitness Equipment</li>
                            <li>Personal Training Programs</li>
                            <li>Friendly Fitness Community</li>
                        </ul>

                        <button className="btn btn-dark mt-3">Kearn More </button>
                </div>
            </div>
        </section>
    );
}
export default About;