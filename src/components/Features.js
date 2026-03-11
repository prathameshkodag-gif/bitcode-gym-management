import "./Features.css"

function Features(){
    return(
    <section className="container py-5">
        <h2 className="text-center mb-5">Why Choose Ouer Gym</h2>
        <div className="row text-center">
            <div className="col-md-3">
                <div className="card shadow p-3">
                    <h4>Modern Equipment</h4>
                    <p>Train with latest professional machines.</p>
                </div>
            </div>

            <div className="col-md-3">
                <div className="card shadow p-3">
                    <h4>Expert Trainers</h4>
                    <p>Certified Trainers help you achieve goals.</p>
                </div>
            </div>

            <div className="col-md-3">
                <div className="card shadow p-3">
                    <h4>Flexible Timing</h4>
                    <p>Workout anytime with flexible schedules.</p>
                </div>
            </div>

            <div className="col-md-3">
                <div className="card shadow p-3">
                    <h4>Nutrition Plan</h4>
                    <p>Personalized diet plans for better results.</p>
                </div>
            </div>
        </div>
    </section>
    );
}
export default Features;