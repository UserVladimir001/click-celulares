import { Link } from "react-router-dom";

interface BannerProps {
  titulo: string;
  texto: string;
  boton: string;
  enlace: string;
  imagen?: string;
}

// Banner de la página. Si recibe una imagen, se muestra como banner grande.
export default function Banner(props: BannerProps) {
  return (
    <section className={props.imagen ? "banner banner-grande" : "banner"}>
      {props.imagen && <img src={props.imagen} alt="CLICK CELULARES" className="hero-img" />}
      <h1>{props.titulo}</h1>
      <p>{props.texto}</p>
      <Link to={props.enlace} className="btn btn-primary">
        {props.boton}
      </Link>
    </section>
  );
}
