import Link from "next/link"
import styles from "./page.module.css"

export default function NotFound() {
    return (
        <main className="text-center pt-5">
            <img src="./img/dangerSimb.svg" height={50} className={styles.dangerSimb}></img>
            <h2 className={`font-weight-bold ${styles.color404}`}>!Ups! Parece que hubo un problema</h2>
            <p>No podemos encontrar la ruta que nos pides</p>
            <p>Vuelve al <Link href="/">Home</Link> y utiliza la barra de navegación</p>
        </main>
    )
}
