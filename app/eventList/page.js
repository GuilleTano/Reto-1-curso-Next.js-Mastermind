import Link from "next/link"
import style from "../page.module.css"

export default function Page() {
  return (
    <>
      {/*LISTA DE EVENTOS*/}
      <main className="container mt-5 mb-5">
        <h2>Lista de eventos</h2>
        <div className="mt-3 px-3">
          <div className="card mb-4">
            <img
              src="./img/jiovani1.jpg"
              className={`card-img-top ${style.listImg}`}
              alt="..."
            />
            <div className="card-body">
              <Link
                type="button"
                className="btn btn-outline-success"
                href="/eventList/event"
              >
                Jovani en vivo! - 16/04/2025
              </Link>
            </div>
          </div>
          <div className="card mb-4">
            <img
              src="./img/evento3.jpg"
              className={`card-img-top ${style.listImg}`}
              alt="..."
            />
            <div className="card-body">
              <button type="button" className="btn btn-outline-success">
                Fiesta en el parque - 24/10/2025
              </button>
            </div>
          </div>
          <div className="card mb-4">
            <img
              src="./img/evento3.jpg"
              className={`card-img-top ${style.listImg}`}
              alt="..."
            />
            <div className="card-body">
              <button type="button" className="btn btn-outline-success">
                Fiesta en el parque - 24/10/2025
              </button>
            </div>
          </div>
          <div className="card mb-4">
            <img
              src="./img/evento3.jpg"
              className={`card-img-top ${style.listImg}`}
              alt="..."
            />
            <div className="card-body">
              <button type="button" className="btn btn-outline-success">
                Fiesta en el parque - 24/10/2025
              </button>
            </div>
          </div>
          <div className="card mb-4">
            <img
              src="./img/evento3.jpg"
              className={`card-img-top ${style.listImg}`}
              alt="..."
            />
            <div className="card-body">
              <button type="button" className="btn btn-outline-success">
                Fiesta en el parque - 24/10/2025
              </button>
            </div>
          </div>
          <div className="card mb-4">
            <img
              src="./img/evento3.jpg"
              className={`card-img-top ${style.listImg}`}
              alt="..."
            />
            <div className="card-body">
              <button type="button" className="btn btn-outline-success">
                Fiesta en el parque - 24/10/2025
              </button>
            </div>
          </div>
          <div className="card mb-4">
            <img
              src="./img/evento3.jpg"
              className={`card-img-top ${style.listImg}`}
              alt="..."
            />
            <div className="card-body">
              <button type="button" className="btn btn-outline-success">
                Fiesta en el parque - 24/10/2025
              </button>
            </div>
          </div>
          <div className="card mb-4">
            <img
              src="./img/evento3.jpg"
              className={`card-img-top ${style.listImg}`}
              alt="..."
            />
            <div className="card-body">
              <button type="button" className="btn btn-outline-success">
                Fiesta en el parque - 24/10/2025
              </button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
