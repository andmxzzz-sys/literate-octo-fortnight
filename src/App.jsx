import { useState, useEffect } from "react";
import "./App.css";
import stickersData from "./data/stickers";

export default function App() {

  const [search, setSearch] = useState("");

  const [filter, setFilter] = useState("all");

  const [country, setCountry] = useState("all");

  const [stickers, setStickers] = useState(() => {

    const guardados =
      localStorage.getItem("stickers");

    return guardados
      ? JSON.parse(guardados)
      : stickersData;
  });

  useEffect(() => {

    localStorage.setItem(
      "stickers",
      JSON.stringify(stickers)
    );

  }, [stickers]);

  function toggleSticker(index) {

    const nuevos = [...stickers];

    nuevos[index].tengo =
      !nuevos[index].tengo;

    setStickers(nuevos);
  }

  const paisesUnicos = [

    ...new Set(
      stickers.map((s) => s.pais)
    )

  ];

  const filtrados = stickers.filter((s) => {

    const coincideBusqueda =

      s.codigo
        .toLowerCase()
        .includes(search.toLowerCase())

      ||

      s.jugador
        .toLowerCase()
        .includes(search.toLowerCase())

      ||

      s.pais
        .toLowerCase()
        .includes(search.toLowerCase());

    const coincidePais =

      country === "all"
        ? true
        : s.pais === country;

    if (filter === "have") {

      return (
        coincideBusqueda &&
        coincidePais &&
        s.tengo
      );
    }

    if (filter === "missing") {

      return (
        coincideBusqueda &&
        coincidePais &&
        !s.tengo
      );
    }

    return (
      coincideBusqueda &&
      coincidePais
    );
  });

  const total = stickers.length;

  const completados =
    stickers.filter((s) => s.tengo).length;

  const porcentaje =
    ((completados / total) * 100).toFixed(1);

  const faltantes =
    total - completados;

  return (

    <div className="container">

      <h1>⚽ Panini Mundial 2026</h1>

      <div className="topbar">

        <input
          type="text"
          placeholder="🔍 Buscar sticker"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        <select
          value={filter}
          onChange={(e) =>
            setFilter(e.target.value)
          }
        >

          <option value="all">
            Todos
          </option>

          <option value="have">
            Tengo
          </option>

          <option value="missing">
            Me faltan
          </option>

        </select>

        <select
          value={country}
          onChange={(e) =>
            setCountry(e.target.value)
          }
        >

          <option value="all">
            🌍 Todos los países
          </option>

          {paisesUnicos.map((pais) => (

            <option
              key={pais}
              value={pais}
            >

              {pais}

            </option>
          ))}

        </select>

      </div>

      <div className="stats">

        <div className="statbox">

          <h2>
            📘 {total}
          </h2>

          <p>
            Total
          </p>

        </div>

        <div className="statbox">

          <h2>
            ✅ {completados}
          </h2>

          <p>
            Tengo
          </p>

        </div>

        <div className="statbox">

          <h2>
            ❌ {faltantes}
          </h2>

          <p>
            Faltan
          </p>

        </div>

        <div className="statbox">

          <h2>
            📊 {porcentaje}%
          </h2>

          <p>
            Completado
          </p>

        </div>

      </div>

      <div className="grid">

        {filtrados.map((sticker, index) => (
<div
  className={
    sticker.jugador.includes("FOIL")
      ? "card foil"
      : "card"
  }
            key={index}
          >

            <div className="country">

              {sticker.bandera}
              {" "}
              {sticker.pais}

            </div>

            <h2 className="code">
              {sticker.codigo}
            </h2>

            <p className="player">
              {sticker.jugador}
            </p>

            <button
              onClick={() =>
                toggleSticker(index)
              }
              className={
                sticker.tengo
                  ? "have"
                  : "missing"
              }
            >

              {sticker.tengo
                ? "✅ Lo tengo"
                : "❌ Me falta"}

            </button>

          </div>
        ))}
      </div>
    </div>
  );
}