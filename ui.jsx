// === Shared UI atoms ===

// ERIC logo - original mark: "E" inside soft rounded square, wordmark next to it
function EricLogo({ size = 32, color = "#0f3d3e", accent = "#f5d020", variant = "full" }) {
  const mark = (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="36" height="36" rx="12" fill={color}/>
      <path d="M13 12h14M13 20h11M13 28h14" stroke={accent} strokeWidth="3.2" strokeLinecap="round"/>
      <circle cx="30" cy="20" r="2" fill={accent}/>
    </svg>
  );
  if (variant === "mark") return mark;
  return (
    <div style={{display:"inline-flex", alignItems:"center", gap: size*0.32}}>
      {mark}
      <div style={{display:"flex", flexDirection:"column", lineHeight: 1}}>
        <span style={{
          fontWeight: 800, fontSize: size*0.66,
          color, letterSpacing: "-.02em",
        }}>
          eric<span style={{color: accent}}>.</span>
        </span>
        {variant === "full" && (
          <span style={{
            fontSize: size*0.27, marginTop: size*0.07, color: color,
            opacity: .65, fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase",
          }}>
            Ente de regulación
          </span>
        )}
      </div>
    </div>
  );
}

// Generic Icon
function Icon({ name, size = 18, color = "currentColor", strokeWidth = 2 }) {
  const s = { width: size, height: size, fill: "none", stroke: color, strokeWidth, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>,
    car: <><path d="M5 17V9l2.5-4h9L19 9v8"/><path d="M3 17h18"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/></>,
    id: <><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="12" r="2"/><path d="M14 10h4M14 14h3"/></>,
    file: <><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v4h5"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    check: <><path d="m5 13 4 4L19 7"/></>,
    x: <><path d="M6 6l12 12M18 6 6 18"/></>,
    chevronRight: <><path d="m9 6 6 6-6 6"/></>,
    chevronLeft: <><path d="m15 6-6 6 6 6"/></>,
    chevronDown: <><path d="m6 9 6 6 6-6"/></>,
    arrowRight: <><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    lock: <><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></>,
    pin: <><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/></>,
    map: <><path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v16M15 6v16"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    money: <><rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M7 12h.01M17 12h.01"/></>,
    chart: <><path d="M3 21h18"/><path d="M7 17v-7M12 17V5M17 17v-4"/></>,
    pieChart: <><path d="M12 3a9 9 0 1 0 9 9h-9z"/></>,
    home: <><path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.2 2.2M17.6 17.6l2.2 2.2M2 12h3M19 12h3M4.2 19.8l2.2-2.2M17.6 6.4l2.2-2.2"/></>,
    users: <><circle cx="9" cy="8" r="3.5"/><path d="M3 20c1-3 3.5-5 6-5s5 2 6 5"/><circle cx="17" cy="9" r="3"/><path d="M16 15c1.8.4 3.6 1.7 4.5 4"/></>,
    bell: <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 7 3 9H3c0-2 3-2 3-9Z"/><path d="M10 21a2 2 0 0 0 4 0"/></>,
    filter: <><path d="M3 5h18l-7 8v6l-4-2v-4z"/></>,
    list: <><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5"/><path d="M21 12H9"/></>,
    eye: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
    edit: <><path d="M4 20h4l11-11-4-4L4 16z"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    refresh: <><path d="M3 12a9 9 0 0 1 16-5"/><path d="M19 4v4h-4"/><path d="M21 12a9 9 0 0 1-16 5"/><path d="M5 20v-4h4"/></>,
    warning: <><path d="M12 3 2 21h20z"/><path d="M12 10v5"/><circle cx="12" cy="18" r=".5" fill={color}/></>,
    info: <><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M12 11v6"/></>,
    speed: <><path d="M5 18a8 8 0 1 1 14 0z"/><path d="m12 14 5-4"/><circle cx="12" cy="14" r="1.2" fill={color}/></>,
    camera: <><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M8 6l2-3h4l2 3"/><circle cx="12" cy="12.5" r="3"/></>,
    shield: <><path d="M12 3 4 6v6c0 5 4 8 8 9 4-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/></>,
    send: <><path d="M3 12 21 4l-3 17-7-6-6 3z"/></>,
    receipt: <><path d="M5 3v18l3-2 3 2 3-2 3 2 3-2V3z"/><path d="M9 8h6M9 12h6M9 16h4"/></>,
    sort: <><path d="m7 4 0 16"/><path d="m4 7 3-3 3 3"/><path d="m14 20 0-16"/><path d="m11 17 3 3 3-3"/></>,
    google: <><path d="M21 11.5h-9v2.5h5.3c-.7 2-2.6 3-5.3 3-3.2 0-5.8-2.6-5.8-5.8s2.6-5.8 5.8-5.8c1.5 0 2.8.5 3.8 1.4l1.9-1.9C16.2 3.4 14.3 2.5 12 2.5c-4.7 0-8.5 3.8-8.5 8.5s3.8 8.5 8.5 8.5c4.9 0 8.2-3.4 8.2-8.3 0-.5-.1-1-.2-1.7z"/></>,
    facebook: <><path d="M14 21v-7h3l.5-3.5H14V8.5c0-1 .3-1.7 1.8-1.7H17V3.8c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.6H7V14h3v7z"/></>,
    mp: <><rect x="3" y="7" width="18" height="11" rx="2"/><path d="M3 11h18"/><circle cx="8" cy="14.5" r="1" fill={color}/></>,
    signature: <><path d="M3 17c4-1 4-6 6-6 1.5 0 1 4 3 4 1.5 0 2-3 3-3 1 0 1 3 3 3 1.5 0 2-2 3-2"/><path d="M3 21h18"/></>,
    upload: <><path d="M12 17V5"/><path d="m7 10 5-5 5 5"/><path d="M5 21h14"/></>,
    trash: <><path d="M4 7h16"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7"/></>,
  };
  return <svg viewBox="0 0 24 24" style={s} aria-hidden="true">{paths[name] || null}</svg>;
}

// Status badge for infractions
function StatusBadge({ estado, size }) {
  const map = {
    pending: { cls: "badge-pending", label: "Pendiente" },
    paid: { cls: "badge-paid", label: "Pagada" },
    expired: { cls: "badge-expired", label: "Vencida" },
    review: { cls: "badge-review", label: "En revisión" },
  };
  const m = map[estado] || { cls: "badge-neutral", label: estado };
  return <span className={`badge ${m.cls}`} style={size==="sm"?{fontSize:11, padding:"3px 8px"}:{}}><span className="dot"></span>{m.label}</span>;
}

// Money
function Money({ amount, dim }) {
  const n = "$ " + amount.toLocaleString("es-AR", { minimumFractionDigits: 0, maximumFractionDigits: 0});
  return <span className="mono" style={{fontWeight: 700, color: dim ? "var(--ink-3)" : "inherit"}}>{n}</span>;
}

// Card with title slot
function Card({ title, action, children, style, className = "card", noPad }) {
  return (
    <div className={className} style={style}>
      {(title || action) && (
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom: noPad ? 0 : 14}}>
          {title && <div style={{fontWeight:700, fontSize:15, color:"var(--teal-900)", letterSpacing:"-.005em"}}>{title}</div>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

// Modal
function Modal({ open, onClose, title, children, footer, width=480 }) {
  if (!open) return null;
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className="modal" style={{maxWidth: width}} onClick={(e)=>e.stopPropagation()}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom: 16}}>
          <div style={{fontSize: 20, fontWeight: 800, color: "var(--teal-900)", letterSpacing: "-.01em"}}>{title}</div>
          <button className="btn btn-ghost btn-icon-only" onClick={onClose}><Icon name="x" size={18}/></button>
        </div>
        <div>{children}</div>
        {footer && <div style={{marginTop: 22, display:"flex", justifyContent:"flex-end", gap: 10}}>{footer}</div>}
      </div>
    </div>
  );
}

// Toast
function Toast({ open, kind, children }) {
  if (!open) return null;
  return (
    <div className={`toast ${kind || ""}`}>
      <Icon name={kind==="error" ? "warning" : "check"} size={18}/>
      {children}
    </div>
  );
}

// Simulated map with pin and address
function SimMap({ height = 200, address, lat, lng }) {
  return (
    <div className="map" style={{height, position:"relative"}}>
      {/* fake roads */}
      <div className="road" style={{height: 14, top: "30%", left: "-2%", right: "-2%", transform: "rotate(-3deg)"}}/>
      <div className="road" style={{height: 10, top: "62%", left: "-5%", right: "-5%", transform: "rotate(2deg)"}}/>
      <div className="road" style={{width: 12, top: 0, bottom: 0, left: "35%"}}/>
      <div className="road" style={{width: 8, top: 0, bottom: 0, left: "72%"}}/>
      {/* pin */}
      <div className="map-pin"/>
      <div style={{position:"absolute", bottom: 8, left: 10, right: 10, display:"flex", gap: 6, justifyContent:"space-between"}}>
        <div style={{background:"rgba(255,255,255,.92)", borderRadius: 6, padding: "6px 10px", fontSize: 12, fontWeight: 600, color:"var(--teal-900)", display:"flex", alignItems:"center", gap: 6}}>
          <Icon name="pin" size={13} color="var(--red)"/> {address}
        </div>
        {lat && (
          <div className="mono" style={{background:"rgba(8,39,40,.85)", color:"#fff", borderRadius: 6, padding: "6px 8px", fontSize: 10.5}}>
            {lat.toFixed(5)}, {lng.toFixed(5)}
          </div>
        )}
      </div>
      <div style={{position:"absolute", top: 8, right: 8, display:"flex", flexDirection:"column", gap: 4}}>
        <button className="btn btn-icon-only" style={{background:"#fff", width:30, height:30, padding:0, borderRadius: 6, boxShadow:"var(--shadow-sm)"}}><Icon name="plus" size={14} color="var(--teal-800)"/></button>
        <button className="btn btn-icon-only" style={{background:"#fff", width:30, height:30, padding:0, borderRadius: 6, boxShadow:"var(--shadow-sm)"}}><span style={{display:"block", width:10, height:2, background:"var(--teal-800)"}}></span></button>
      </div>
    </div>
  );
}

// Photo evidence placeholder
function PhotoEvidence({ height = 200, label = "Cámara 12 · Av. San Martín", time = "22/05/2026 14:38", patente }) {
  return (
    <div className="photo" style={{height, display:"flex", alignItems:"center", justifyContent:"center", position:"relative"}}>
      <div className="corner">REC ● EVIDENCIA</div>
      <div style={{textAlign:"center"}}>
        <Icon name="camera" size={40} color="#cfdada" />
        <div style={{marginTop: 8, fontSize: 11, opacity:.85}}>{label}</div>
        {patente && <div className="mono" style={{marginTop: 4, fontWeight: 700, fontSize: 14, color: "#fff", letterSpacing: ".05em"}}>{patente}</div>}
      </div>
      <div className="timestamp">{time}</div>
    </div>
  );
}

// Acta digital
function ActaDigital({ inf }) {
  return (
    <div className="acta">
      <div className="acta-watermark">ACTA · ERIC</div>
      <div style={{textAlign:"center", marginBottom: 14}}>
        <div style={{letterSpacing:".25em", fontSize: 10, color:"var(--ink-3)"}}>ENTE DE REGULACIÓN DE INFRACCIONES CIUDADANAS</div>
        <div style={{fontWeight: 700, color:"var(--teal-900)", marginTop: 4, fontSize: 14}}>ACTA DE INFRACCIÓN N° {inf.acta}</div>
      </div>
      <div style={{borderTop:"1px dashed var(--line-2)", borderBottom:"1px dashed var(--line-2)", padding: "10px 0", marginBottom: 10}}>
        <div>EXPEDIENTE: {inf.id}</div>
        <div>FECHA: {window.MOCK.fmtDateTime(inf.fecha)}</div>
        <div>LOCALIDAD: {inf.localidad.toUpperCase()}</div>
        <div>UBICACIÓN: {inf.direccion.toUpperCase()}</div>
        <div>GEOREF: {inf.lat.toFixed(5)}, {inf.lng.toFixed(5)}</div>
      </div>
      <div style={{marginBottom: 10}}>
        <div>INFRACTOR: {inf.infractor.nombre.toUpperCase()}</div>
        <div>DNI: {inf.infractor.dni}</div>
        <div>VEHÍCULO: {inf.vehiculo.marca.toUpperCase()} · {inf.vehiculo.color.toUpperCase()}</div>
        <div>DOMINIO: {inf.vehiculo.patente}</div>
      </div>
      <div style={{marginBottom: 10}}>
        <div>TIPIFICACIÓN: {inf.tipo.code} - {inf.tipo.label.toUpperCase()}</div>
        <div>MONTO BASE: {window.MOCK.fmtMoney(inf.montoBase)}</div>
        {inf.descuentoActivo && <div>DESCUENTO {inf.descuentoPct}% POR PAGO VOLUNTARIO</div>}
        <div>VENCIMIENTO VOLUNTARIO: {window.MOCK.fmtDate(inf.vencimientoVoluntario)}</div>
      </div>
      <div style={{display:"flex", justifyContent:"space-between", marginTop: 18}}>
        <div>
          <div style={{borderTop: "1px solid var(--ink-3)", paddingTop: 4, marginTop: 30, width: 180}}>
            <div style={{fontSize: 10}}>FIRMA AUTORIDAD ACTUANTE</div>
            <div style={{fontSize: 10}}>{inf.autoridad}</div>
          </div>
          <span className="sig" style={{position:"absolute", marginTop: -34, marginLeft: 12}}>{inf.autoridad.replace("Insp. ","")}</span>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{border:"1px solid var(--ink-3)", padding: 8, fontSize: 9, lineHeight: 1.3, width: 140}}>
            <div style={{fontWeight: 700}}>FIRMA DIGITAL</div>
            <div style={{wordBreak:"break-all", marginTop: 4, color:"var(--ink-3)"}}>SHA-256<br/>9f3a1c…b87e21</div>
            <div style={{marginTop: 4, color:"var(--green)"}}>● VERIFICADA</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Tipo icon (visual diversity)
function TipoIcon({ code, size = 22, color = "var(--teal-700)" }) {
  const map = {
    VEL: "speed", EST: "car", SEM: "warning", DOC: "file",
    CAS: "shield", CIN: "shield", GIR: "refresh", RES: "trash",
  };
  return <Icon name={map[code] || "file"} size={size} color={color}/>;
}

// Bar chart
function BarChart({ data, accentIdx, valueFmt }) {
  const max = Math.max(...data.map(d=>d.value));
  return (
    <div>
      <div className="bar-chart">
        {data.map((d, i) => (
          <div key={i} style={{flex: 1, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"end", gap: 6}}>
            <div className="mono" style={{fontSize: 10.5, color: "var(--ink-3)", fontWeight: 600}}>
              {valueFmt ? valueFmt(d.value) : d.value}
            </div>
            <div className={"bar " + (i===accentIdx ? "accent" : "")} style={{height: (d.value/max*100)+"%", width: "78%"}}/>
            <div className="bar-label">{d.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Donut (simple SVG)
function Donut({ segments, size = 120, thickness = 22 }) {
  const total = segments.reduce((s, x) => s + x.value, 0);
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--line)" strokeWidth={thickness}/>
      {segments.map((s, i) => {
        const len = (s.value / total) * c;
        const off = c - len;
        const rot = (acc / total) * 360 - 90;
        acc += s.value;
        return (
          <circle key={i} cx={size/2} cy={size/2} r={r} fill="none"
            stroke={s.color} strokeWidth={thickness}
            strokeDasharray={`${len} ${c - len}`}
            transform={`rotate(${rot} ${size/2} ${size/2})`}
            strokeLinecap="butt"
          />
        );
      })}
      <text x="50%" y="48%" textAnchor="middle" fontSize="20" fontWeight="800" fill="var(--teal-900)" fontFamily="Plus Jakarta Sans">{total}</text>
      <text x="50%" y="62%" textAnchor="middle" fontSize="10" fill="var(--ink-3)" fontWeight="600" letterSpacing=".1em">TOTAL</text>
    </svg>
  );
}

Object.assign(window, {
  EricLogo, Icon, StatusBadge, Money, Card, Modal, Toast,
  SimMap, PhotoEvidence, ActaDigital, TipoIcon,
  BarChart, Donut,
});
