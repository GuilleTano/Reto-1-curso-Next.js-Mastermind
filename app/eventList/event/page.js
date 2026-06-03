import style from "../../page.module.css"

export default function Page() {
  return (
    <>
      {/*DETALLES EVENTO*/}
      <main className="container  mt-5 mb-5">
        {/*INFO*/}
        <h2 className="text-center">Jovani en vivo!</h2>
        <div className="row mt-3 px-4">
          <p className="fs-4 ">
            Epico concierto del aclamado artista Jovani Vazquez. Incluyó sus grandes
            exitos como "Elden Ring", "Lagartijo, iguana, lagarto", "Quisiera ser
            una mosca", entre otros.
            <br />
            Sin duda, un evento que no volverá a repetirse. Lo dejó claro la
            audiencia que estuvo allí.
          </p>
          <p className="fs-5 fw-bold">Fecha: 16/04/2025</p>
          <p className="fs-5 fw-bold">Lugar: Plaza Mayor</p>
        </div>
        {/*GALERIA*/}
        <div className="container mt-4">
          <div
            id="carouselExampleAutoplaying"
            className="carousel slide"
            data-bs-ride="carousel"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src="../../img/jiovani1.jpg"
                  className={`d-block w-100 ${style.carouselEvent}`}
                  alt="..."
                />
              </div>
              <div className="carousel-item">
                <img
                  src="../../img/jiovani2.jpg"
                  className={`d-block w-100 ${style.carouselEvent}`}
                  alt="..."
                />
              </div>
              <div className="carousel-item">
                <img
                  src="../../img/jiovani3.jpg"
                  className={`d-block w-100 ${style.carouselEvent}`}
                  alt="..."
                />
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="prev"
            >
              <span className="carousel-control-prev-icon" aria-hidden="true" />
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleAutoplaying"
              data-bs-slide="next"
            >
              <span className="carousel-control-next-icon" aria-hidden="true" />
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
