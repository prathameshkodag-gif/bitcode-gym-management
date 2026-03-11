import heroimage from "../images/gym.jpg"
import "./Hero.css"

function Hero(){
    return(
        <section className="hero">
            <div className="hero-text">
                <h1>Transform Your Body & Mind</h1>
                <p>Join our smart fitness programs designed to help you achieve
               strength, balance, and confidence.
             </p>
            <button>Join Now</button>
            </div>
            <div className="hero-image">
                <img src={heroimage} alt="gym"/>
            </div>
        </section>
    );
}
export default Hero;