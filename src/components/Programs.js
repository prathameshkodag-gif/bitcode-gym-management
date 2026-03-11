import "./Programs.css"
import strength from"../images/strength.jpg"
import yoga from"../images/yoga.jpg"
import crossfit from"../images/crossfit.jpg"

function Programs(){
    return(
        <section className="programs container py-5">
            <h2 className="text-center mb-5">Our Programs</h2>

            <div className="row g-4">
                <div className="col-md-4">
                <div className="card programs-card">
                <img src={strength} className="card-img-top" alt="Strength"/>
                <div className="card-body text-center">
                    <h5 className="card-title">Strength Training</h5>
                    <p>Build muscle & increase power with expert guidance</p>
                </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card program-card">
                        <img src={yoga} className="card-img-top" alt="Yoga"/>
                        <div className="card-body text-center">
                            <h5 className="card-title">Youga Classes</h5>
                            <p>Improve flexibility and mental balance.</p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card program-card">
                        <img src={crossfit} className="card-img-top" alt="Crossfit"/>
                        <div className="card-body text-center">
                            <h5 className="card-title">CrossFit Training</h5>
                            <p>High-intensity workouts to boost strength</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Programs;