/* =========================================================
   RENDER · Sección 01 Institución
   ========================================================= */
function renderInstitucion() {
  const cont = document.getElementById("institucion-content");
  if (!cont || typeof INSTITUCION === "undefined") return;

  const { ubicacion, acerca, servicios, organizacion } = INSTITUCION;

  /* ---------- 1. Acerca de + ubicación ---------- */
  const acercaHTML = `
    <div class="subsection">
      <div class="grid grid--2 grid--center">
        <div class="about reveal">
          <h3 class="subsection__title">Acerca de Yahoo!</h3>
          ${acerca.map((p) => `<p>${p}</p>`).join("")}
        </div>

        <div class="card location reveal">
          <div class="location__map">
            <a href="${ubicacion.enlaceMaps}" target="_blank" rel="noopener" class="location__open">
              ${icono("ampliar", "icon icon--sm")} Abrir en Maps
            </a>
            <iframe
              src="${ubicacion.mapaEmbed}"
              title="Mapa de la sede central de Yahoo"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              allowfullscreen></iframe>
          </div>
          <div class="location__info">
            <span class="icon-box icon-box--lg">${icono("ubicacion")}</span>
            <div>
              <strong>Sede principal</strong>
              <p>${ubicacion.direccion}</p>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  /* ---------- 2. Ecosistema de servicios ---------- */
  const serviciosHTML = `
    <div class="subsection">
      <h3 class="subsection__title">Ecosistema Yahoo!</h3>
      <p class="text-muted mb-6">Plataformas integradas bajo una misma marca, que van más allá de la búsqueda y el correo.</p>
      <div class="grid grid--5">
        ${servicios
          .map(
            (s) => `
          <article class="card service reveal" style="--accent:${s.color}">
            <button class="service__img zoomable" data-lightbox="${s.img}" data-caption="${s.nombre}">
              <img src="${s.img}" alt="Captura de ${s.nombre}" loading="lazy">
            </button>
            <div class="service__body">
              <h4 class="service__name"><span class="dot"></span>${s.nombre}</h4>
              <p>${s.descripcion}</p>
              <a href="${s.url}" target="_blank" rel="noopener" class="service__btn">
                Visitar sitio ${icono("flecha", "icon icon--sm")}
              </a>
            </div>
          </article>`
          )
          .join("")}
      </div>
    </div>`;

  /* ---------- 3. Organización (organigrama en HTML) ---------- */
  const { consejo, ceo, directivos } = organizacion;
  const orgHTML = `
    <div class="subsection">
      <div class="subsection__head">
        <div>
          <h3 class="subsection__title">Organización de la empresa</h3>
          <p class="text-muted">${organizacion.descripcion}</p>
        </div>
        <button class="btn btn--outline btn--sm" data-lightbox="${organizacion.organigrama}" data-caption="Figura 1.8 · Organigrama empresarial de Yahoo">
          ${icono("ampliar", "icon icon--sm")} Ver organigrama original
        </button>
      </div>

      <div class="org reveal">
        <div class="org__node org__node--board">
          <span class="org__role">${consejo.cargo}</span>
          <strong>${consejo.nombre}</strong>
          <small>${consejo.funcion}</small>
        </div>
        <div class="org__line"></div>
        <div class="org__node org__node--ceo">
          <span class="org__role">${ceo.cargo}</span>
          <strong>${ceo.nombre}</strong>
        </div>
        <div class="org__line"></div>
        <div class="org__row">
          ${directivos
            .map(
              (d) => `
            <div class="org__node">
              <span class="badge">${d.sigla}</span>
              <strong>${d.nombre}</strong>
              <small>${d.cargo}</small>
            </div>`
            )
            .join("")}
        </div>
      </div>
    </div>`;

  cont.innerHTML = acercaHTML + serviciosHTML + orgHTML;
}