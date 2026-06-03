import Link from "next/link"
import styles from "./page.module.css"

export default function Home() {
  return (
    <main>
      {/*CAROUSEL*/}
      <div id="carouselExampleIndicators" className="carousel slide">
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to={0}
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          />
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to={1}
            aria-label="Slide 2"
          />
          <button
            type="button"
            data-bs-target="#carouselExampleIndicators"
            data-bs-slide-to={2}
            aria-label="Slide 3"
          />
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="./img/evento2.jpg"
              className={`d-block w-100 ${styles.carouselImg}`}
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="./img/evento1.png"
              className={`d-block w-100 ${styles.carouselImg}`}
              alt="..."
            />
          </div>
          <div className="carousel-item">
            <img
              src="./img/evento3.jpg"
              className={`d-block w-100 ${styles.carouselImg}`}
              alt="..."
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true" />
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true" />
          <span className="visually-hidden">Next</span>
        </button>
      </div>
      {/*RECIENTES*/}
      <div className="container mt-5 mb-5">
        <h2>Eventos Recientes</h2>
        <div className="row row-cols-1 row-cols-md-2 g-3">
          <div className="col">
            <div className="card  mb-3" style={{ maxWidth: 540 }}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src="./img/caption.jpg"
                    className="img-fluid rounded-start"
                    alt="..."
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">Jovani en vivo!</h5>
                    <p className="card-text">
                      Epico concierto del aclamado Jovani Vazquez. Incluyó sus
                      grandes exitos como "Elden Ring", "Lagartijo, iguana,
                      lagarto", "Quisiera ser una mosca", entre otros.
                      <Link
                        type="button"
                        className="btn btn-link btn-sm"
                        href="/eventList/event"
                      >
                        Leer más
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card  mb-3" style={{ maxWidth: 540 }}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src="./img/caption.jpg"
                    className="img-fluid rounded-start"
                    alt="..."
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">Jovani en vivo!</h5>
                    <p className="card-text">
                      Epico concierto del aclamado Jovani Vazquez. Incluyó sus
                      grandes exitos como "Elden Ring", "Lagartijo, iguana,
                      lagarto", "Quisiera ser una mosca", entre otros.
                      <button type="button" className="btn btn-link btn-sm">
                        Leer más
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card  mb-3" style={{ maxWidth: 540 }}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src="./img/caption.jpg"
                    className="img-fluid rounded-start"
                    alt="..."
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">Jovani en vivo!</h5>
                    <p className="card-text">
                      Epico concierto del aclamado Jovani Vazquez. Incluyó sus
                      grandes exitos como "Elden Ring", "Lagartijo, iguana,
                      lagarto", "Quisiera ser una mosca", entre otros.
                      <button type="button" className="btn btn-link btn-sm">
                        Leer más
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card  mb-3" style={{ maxWidth: 540 }}>
              <div className="row g-0">
                <div className="col-md-4">
                  <img
                    src="./img/caption.jpg"
                    className="img-fluid rounded-start"
                    alt="..."
                  />
                </div>
                <div className="col-md-8">
                  <div className="card-body">
                    <h5 className="card-title">Jovani en vivo!</h5>
                    <p className="card-text">
                      Epico concierto del aclamado Jovani Vazquez. Incluyó sus
                      grandes exitos como "Elden Ring", "Lagartijo, iguana,
                      lagarto", "Quisiera ser una mosca", entre otros.
                      <button type="button" className="btn btn-link btn-sm">
                        Leer más
                      </button>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
