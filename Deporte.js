
(() => {
  const root = document.getElementById("mi-reproductor");
  if (!root) return;

  const destino = "https://budgetezy.org/4/81e147ac9725070ff2b334772bc8e41d";

  const iconos = {
    play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>',
    iniciar: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8l6 4-6 4z" fill="currentColor"/></svg>',
    cambiar: '<svg viewBox="0 0 24 24"><path d="M4 7h14l-3-3m5 13H6l3 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    anuncios: '<svg viewBox="0 0 24 24"><path d="M3 10v4h4l9 5V5l-9 5H3zm14-1a4 4 0 010 6m2-9a8 8 0 010 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    premium: '<svg viewBox="0 0 24 24"><path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="currentColor"/></svg>'
  };

  const style = document.createElement("style");
  style.textContent = `
    #mi-reproductor {
      width: 100%;
      max-width: 1500px;
      margin: 0 auto;
      padding: 0 15px;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }

    #mi-reproductor * {
      box-sizing: border-box;
    }

    #mi-reproductor .promo-player {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      aspect-ratio: 16 / 9;
      background: #000;
      border-radius: 5px;
      overflow: hidden;
      text-decoration: none;
      cursor: pointer;
    }

    #mi-reproductor .promo-play {
      width: 76px;
      height: 76px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(255,255,255,.16);
      border: 2px solid #fff;
      border-radius: 50%;
      color: #fff;
      transition: transform .2s, background .2s;
    }

    #mi-reproductor .promo-player:hover .promo-play {
      transform: scale(1.1);
      background: rgba(255,255,255,.28);
    }

    #mi-reproductor .promo-play svg {
      width: 38px;
      height: 38px;
      margin-left: 4px;
    }

    #mi-reproductor .promo-buttons {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 9px;
      max-width: 728px;
      margin: 12px auto 0;
    }

    #mi-reproductor .promo-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      min-height: 65px;
      padding: 10px 12px;
      border-radius: 5px;
      color: #fff;
      text-decoration: none;
      text-align: center;
      font-size: 14px;
      font-weight: 700;
      line-height: 1.2;
      transition: filter .2s, transform .2s;
    }

    #mi-reproductor .promo-btn:hover {
      filter: brightness(1.12);
      transform: translateY(-2px);
    }

    #mi-reproductor .promo-btn svg {
      width: 22px;
      height: 22px;
      flex-shrink: 0;
    }

    #mi-reproductor .btn-iniciar {
      background: linear-gradient(135deg, #ed3434, #a90000);
    }

    #mi-reproductor .btn-cambiar {
      background: linear-gradient(135deg, #ff9d27, #e65b00);
    }

    #mi-reproductor .btn-anuncios {
      background: linear-gradient(135deg, #20b96b, #087d42);
    }

    #mi-reproductor .btn-premium {
      background: linear-gradient(135deg, #8755e9, #5124a8);
    }

    #mi-reproductor .promo-note {
      margin: 8px 0 0;
      color: #777;
      font-size: 11px;
      text-align: center;
    }

    @media (max-width: 480px) {
      #mi-reproductor .promo-play {
        width: 60px;
        height: 60px;
      }

      #mi-reproductor .promo-play svg {
        width: 30px;
        height: 30px;
      }

      #mi-reproductor .promo-buttons {
        gap: 7px;
        margin-top: 9px;
      }

      #mi-reproductor .promo-btn {
        min-height: 55px;
        padding: 8px 5px;
        gap: 5px;
        font-size: 11px;
      }

      #mi-reproductor .promo-btn svg {
        width: 18px;
        height: 18px;
      }
    }
  `;
  root.appendChild(style);

  const link = (contenido, clase, etiqueta) => {
    const a = document.createElement("a");
    a.href = destino;
    a.target = "_blank";
    a.rel = "nofollow sponsored noopener";
    a.className = clase;
    a.setAttribute("aria-label", etiqueta);
    a.innerHTML = contenido;
    return a;
  };

  const player = link(
    `<span class="promo-play">${iconos.play}</span>`,
    "promo-player",
    "Abrir enlace promocional"
  );

  const buttons = document.createElement("div");
  buttons.className = "promo-buttons";

  buttons.append(
    link(`${iconos.iniciar}<span>INICIAR TRANSMISIÓN</span>`, "promo-btn btn-iniciar", "Iniciar transmisión"),
    link(`${iconos.cambiar}<span>CAMBIAR CANAL</span>`, "promo-btn btn-cambiar", "Cambiar canal"),
    link(`${iconos.anuncios}<span>VER SIN ANUNCIOS MOLESTOS</span>`, "promo-btn btn-anuncios", "Ver sin anuncios molestos"),
    link(`${iconos.premium}<span>CANAL PREMIUM HD</span>`, "promo-btn btn-premium", "Canal Premium HD")
  );

  const note = document.createElement("p");
  note.className = "promo-note";
  note.textContent = "Enlaces promocionales";

  root.append(player, buttons, note);
})();
