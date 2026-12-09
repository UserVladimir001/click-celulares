import { useState, type FormEvent } from "react";
import { textos } from "../datos/textos";
import { enlaceGmail, enlaceWhatsapp } from "../utilidades/funciones";
import type { Idioma, Mensaje } from "../tipos/tipos";

interface FormularioProps {
  idioma: Idioma;
  alEnviar: (mensaje: Mensaje) => void;
}

// Formulario de contacto con validación. Cada campo se guarda con useState.
export default function Formulario({ idioma, alEnviar }: FormularioProps) {
  const t = textos[idioma];

  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [errorNombre, setErrorNombre] = useState("");
  const [errorCorreo, setErrorCorreo] = useState("");
  const [errorTelefono, setErrorTelefono] = useState("");
  const [errorMensaje, setErrorMensaje] = useState("");

  const [enviado, setEnviado] = useState(false);
  // Último mensaje válido: con él se arman los botones de WhatsApp y Gmail.
  const [ultimo, setUltimo] = useState<Mensaje | null>(null);

  // onSubmit: evita que la página se recargue y revisa cada campo.
  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    let todoBien = true;
    setErrorNombre("");
    setErrorCorreo("");
    setErrorTelefono("");
    setErrorMensaje("");

    if (nombre.trim() === "") {
      setErrorNombre(t.errObligatorio);
      todoBien = false;
    }

    if (correo.trim() === "") {
      setErrorCorreo(t.errObligatorio);
      todoBien = false;
    } else if (correo.indexOf("@") === -1 || correo.indexOf(".") === -1) {
      setErrorCorreo(t.errCorreo);
      todoBien = false;
    }

    // El teléfono es opcional, pero si se escribe debe tener al menos 7 caracteres.
    if (telefono.trim() !== "" && telefono.trim().length < 7) {
      setErrorTelefono(t.errTelefono);
      todoBien = false;
    }

    if (mensaje.trim() === "") {
      setErrorMensaje(t.errObligatorio);
      todoBien = false;
    } else if (mensaje.trim().length < 10) {
      setErrorMensaje(t.errMensaje);
      todoBien = false;
    }

    if (todoBien) {
      const nuevo: Mensaje = { id: Date.now(), nombre, correo, telefono, mensaje };
      alEnviar(nuevo);
      setUltimo(nuevo);
      setEnviado(true);
      setNombre("");
      setCorreo("");
      setTelefono("");
      setMensaje("");
    } else {
      setEnviado(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={enviar} noValidate>
      <div className="field">
        <label htmlFor="nombre">{t.nombreCompleto}</label>
        <input
          id="nombre"
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className={errorNombre ? "invalid" : ""}
        />
        {errorNombre && <span className="error-text">{errorNombre}</span>}
      </div>

      <div className="field">
        <label htmlFor="correo">{t.correoElectronico}</label>
        <input
          id="correo"
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          className={errorCorreo ? "invalid" : ""}
        />
        {errorCorreo && <span className="error-text">{errorCorreo}</span>}
      </div>

      <div className="field">
        <label htmlFor="telefono">
          {t.telefono} <small>{t.opcional}</small>
        </label>
        <input
          id="telefono"
          type="tel"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          className={errorTelefono ? "invalid" : ""}
        />
        {errorTelefono && <span className="error-text">{errorTelefono}</span>}
      </div>

      <div className="field">
        <label htmlFor="mensaje">{t.mensaje}</label>
        <textarea
          id="mensaje"
          rows={5}
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          className={errorMensaje ? "invalid" : ""}
        />
        {errorMensaje && <span className="error-text">{errorMensaje}</span>}
      </div>

      <button type="submit" className="btn btn-primary">
        {t.enviar}
      </button>

      {enviado && <p className="form-success">{t.enviado}</p>}

      {ultimo && (
        <div className="enviar-botones">
          <a className="btn btn-primary" href={enlaceWhatsapp(ultimo)} target="_blank">
            {t.enviarWhatsapp}
          </a>
          <a className="btn btn-outline" href={enlaceGmail(ultimo)} target="_blank">
            {t.enviarGmail}
          </a>
        </div>
      )}
    </form>
  );
}
