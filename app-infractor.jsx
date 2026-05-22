// === PUBLIC / INFRACTOR FLOW ===

function PublicNav({ go, current }) {
  return (
    <div className="nav fadein">
      <div onClick={() => go("home")} style={{cursor:"pointer"}}>
        <EricLogo size={28} color="#fff" accent="var(--yellow)" variant="full" />
      </div>
      <div className="nav-links">
        <a className={current==="home"?"active":""} onClick={() => go("home")}>Inicio</a>
        <a onClick={() => go("home")}>Cómo funciona</a>
        <a onClick={() => go("home")}>Normativa</a>
        <a onClick={() => go("home")}>Contacto</a>
      </div>
      <div style={{display:"flex", gap: 10, alignItems:"center"}}>
        <button className="btn btn-ghost" style={{color:"#d4e3e3"}} onClick={() => go("admin-login")}>Soy de la entidad</button>
        <button className="btn btn-primary" onClick={() => go("login")}>
          Consultar infracción <Icon name="arrowRight" size={16}/>
        </button>
      </div>
    </div>
  );
}

// 1. HOME
function HomeScreen({ go }) {
  return (
    <div className="fadein">
      <PublicNav go={go} current="home"/>
      {/* Hero */}
      <div style={{padding: "70px 80px 40px", maxWidth: 1280, margin: "0 auto", display:"grid", gridTemplateColumns:"1.1fr .9fr", gap: 60, alignItems:"center"}}>
        <div>
          <div className="tag-strip" style={{marginBottom: 22}}>
            <span style={{width:8, height:8, borderRadius:"50%", background:"var(--amber)"}}></span>
            Portal oficial de gestión de infracciones
          </div>
          <h1 style={{fontSize: 72, lineHeight: 1.02, fontWeight: 800, color: "var(--teal-900)", margin: 0, letterSpacing: "-.025em"}}>
            Consultá<br/>
            y pagá tu<br/>
            <span style={{color: "var(--yellow)"}}>infracción</span><span style={{color: "var(--teal-900)"}}>.</span>
          </h1>
          <p style={{fontSize: 18, color: "var(--ink-2)", maxWidth: 480, marginTop: 26, lineHeight: 1.55}}>
            Buscá tu acta con DNI o patente, revisá el detalle completo y abonala desde casa con Mercado Pago. Si pagás dentro de los primeros 15 días, accedés a descuento por pago voluntario.
          </p>
          <div style={{display:"flex", gap: 12, marginTop: 32}}>
            <button className="btn btn-primary btn-lg" onClick={() => go("login")}>
              Consultar mi infracción <Icon name="arrowRight" size={18}/>
            </button>
            <button className="btn btn-outline btn-lg" onClick={() => go("how")}>
              Cómo funciona
            </button>
          </div>
          <div style={{display:"flex", gap: 40, marginTop: 48, borderTop:"1px solid var(--line)", paddingTop: 24}}>
            <Stat n="24/7" lbl="Acceso seguro"/>
            <Stat n="-30%" lbl="Pago voluntario"/>
            <Stat n="3" lbl="Localidades activas"/>
          </div>
        </div>
        {/* Right column: floating mini cards */}
        <div style={{position:"relative", height: 520}}>
          <div style={{position:"absolute", top:0, left:30, width: 320}} className="card lift">
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom: 10}}>
              <div>
                <div className="label-up" style={{color:"var(--ink-3)"}}>Acta</div>
                <div className="mono" style={{fontSize: 14, fontWeight: 700, color:"var(--teal-900)"}}>A-2026091</div>
              </div>
              <StatusBadge estado="pending"/>
            </div>
            <div style={{fontWeight: 700, color:"var(--teal-900)", fontSize: 16, marginBottom: 6}}>Exceso de velocidad</div>
            <div style={{fontSize: 13, color:"var(--ink-3)", marginBottom: 14}}>
              <Icon name="pin" size={13} color="var(--ink-3)"/> Villa del Rosario · Av. San Martín
            </div>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop: 12, borderTop:"1px solid var(--line)"}}>
              <div>
                <div className="label-up" style={{color:"var(--ink-3)"}}>A pagar</div>
                <Money amount={33600}/>
              </div>
              <span className="badge badge-discount"><Icon name="check" size={11}/> -30%</span>
            </div>
          </div>

          <div style={{position:"absolute", top: 180, right: 0, width: 280}} className="card-yellow lift">
            <div style={{display:"flex", alignItems:"center", gap: 10, marginBottom: 12}}>
              <div style={{width:36, height:36, borderRadius:"50%", background:"#fff", display:"flex", alignItems:"center", justifyContent:"center"}}>
                <Icon name="check" size={20} color="var(--green)"/>
              </div>
              <div style={{fontWeight: 700, color: "var(--teal-900)"}}>Pago confirmado</div>
            </div>
            <div style={{fontSize: 13, color:"var(--teal-800)"}}>Operación <span className="mono">MP-778345</span> aprobada. Comprobante enviado a tu correo.</div>
          </div>

          <div style={{position:"absolute", bottom: 0, left: 0, width: 360}} className="card-teal lift">
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom: 14}}>
              <div className="label-up" style={{color:"#86a4a5"}}>Resumen mensual</div>
              <Icon name="chart" size={16} color="#86a4a5"/>
            </div>
            <div style={{display:"flex", alignItems:"end", gap: 8, height: 80, marginBottom: 14}}>
              {[40, 56, 32, 68, 44, 90, 72, 84].map((h,i) => (
                <div key={i} style={{flex:1, height: h+"%", background: i===5?"var(--yellow)":"#1f6b6c", borderRadius: "4px 4px 0 0"}}/>
              ))}
            </div>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline"}}>
              <div>
                <div style={{fontSize: 24, fontWeight: 800}}>$ 1.602.000</div>
                <div style={{fontSize: 12, color:"#9bb6b6"}}>Recaudado mayo</div>
              </div>
              <div style={{color:"var(--yellow)", fontSize: 13, fontWeight: 700}}>+ 12,4%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Process strip */}
      <div style={{background: "var(--teal-900)", color: "#fff", borderRadius: "28px", margin: "20px 24px 24px", padding: "44px 60px"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"end", marginBottom: 32}}>
          <div>
            <div className="label-up" style={{color: "var(--yellow)"}}>Cómo funciona</div>
            <h2 style={{margin: "8px 0 0", fontSize: 36, fontWeight: 800, letterSpacing: "-.015em"}}>Cuatro pasos<br/>simples.</h2>
          </div>
          <div style={{maxWidth: 360, color:"#a8c2c2", fontSize: 14, lineHeight: 1.55}}>
            Diseñado para que cualquier ciudadano pueda regularizar su situación en menos de 3 minutos, desde cualquier dispositivo.
          </div>
        </div>
        <div style={{display:"grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16}}>
          {[
            {n:"01", t:"Buscar", d:"Ingresá tu DNI o patente para encontrar infracciones asociadas a tu nombre."},
            {n:"02", t:"Revisar", d:"Visualizá el acta digital, fotografía y georreferencia del lugar del hecho."},
            {n:"03", t:"Pagar", d:"Abonás con Mercado Pago. Si estás en los primeros 15 días, hay descuento."},
            {n:"04", t:"Descargar", d:"Recibís el comprobante en PDF y mail. La infracción queda cerrada al instante."},
          ].map((s,i) => (
            <div key={i} style={{padding: 24, background: "rgba(255,255,255,.04)", borderRadius: 16, border: "1px solid rgba(255,255,255,.08)"}}>
              <div className="mono" style={{color: "var(--yellow)", fontSize: 13, fontWeight: 700, letterSpacing:".05em", marginBottom: 14}}>{s.n}</div>
              <div style={{fontWeight: 700, fontSize: 22, marginBottom: 10, letterSpacing:"-.01em"}}>{s.t}</div>
              <div style={{fontSize: 13.5, color: "#a8c2c2", lineHeight: 1.55}}>{s.d}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div style={{padding: "20px 80px 80px", maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24}}>
        <div className="card" style={{padding: 32}}>
          <div className="label-up" style={{color: "var(--teal-700)"}}>Para ciudadanos</div>
          <div style={{fontSize: 28, fontWeight: 800, color: "var(--teal-900)", letterSpacing:"-.01em", margin: "8px 0 14px"}}>Acceder al portal</div>
          <p style={{color: "var(--ink-2)", fontSize: 14.5, lineHeight: 1.55, marginBottom: 22}}>
            Ingresá con Google, Facebook o correo electrónico. Tus datos están protegidos bajo Ley 25.326 de Habeas Data.
          </p>
          <button className="btn btn-dark" onClick={() => go("login")}>Ingresar <Icon name="arrowRight" size={16}/></button>
        </div>
        <div className="card-cream" style={{padding: 32}}>
          <div className="label-up" style={{color:"var(--teal-700)"}}>Para entidades</div>
          <div style={{fontSize: 28, fontWeight: 800, color: "var(--teal-900)", letterSpacing:"-.01em", margin: "8px 0 14px"}}>Panel administrativo</div>
          <p style={{color: "var(--ink-2)", fontSize: 14.5, lineHeight: 1.55, marginBottom: 22}}>
            Acceso exclusivo para personal autorizado de los municipios adheridos. Gestión de actas, pagos y reportes.
          </p>
          <button className="btn btn-outline" onClick={() => go("admin-login")}>Ingreso institucional <Icon name="arrowRight" size={16}/></button>
        </div>
      </div>

      <Footer/>
    </div>
  );
}

function Stat({ n, lbl }) {
  return (
    <div>
      <div style={{fontSize: 28, fontWeight: 800, color: "var(--teal-900)", letterSpacing:"-.02em"}}>{n}</div>
      <div style={{fontSize: 12.5, color: "var(--ink-3)", fontWeight: 500}}>{lbl}</div>
    </div>
  );
}

function Footer() {
  return (
    <div style={{padding: "32px 80px", borderTop: "1px solid var(--line)", display: "flex", justifyContent:"space-between", alignItems:"center", color:"var(--ink-3)", fontSize: 12.5}}>
      <div style={{display:"flex", gap: 14, alignItems:"center"}}>
        <EricLogo size={22} variant="mark"/>
        <span>© 2026 ERIC · Ente de Regulación de Infracciones Ciudadanas · Provincia de Córdoba</span>
      </div>
      <div style={{display:"flex", gap: 22}}>
        <a>Términos</a>
        <a>Privacidad</a>
        <a>Accesibilidad</a>
        <a>Mesa de ayuda</a>
      </div>
    </div>
  );
}

// 2. LOGIN
function LoginScreen({ go, onLogin }) {
  const [email, setEmail] = React.useState("");
  const [pwd, setPwd] = React.useState("");
  return (
    <div className="fadein" style={{minHeight: "100vh", display:"flex"}}>
      {/* left brand panel */}
      <div style={{width: "44%", background: "var(--teal-900)", color: "#fff", padding: 56, display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative", overflow: "hidden"}}>
        <div style={{position:"absolute", inset: 0, background: "radial-gradient(800px 400px at 20% 80%, rgba(245,208,32,.10), transparent)"}}></div>
        <div style={{position:"relative"}}>
          <EricLogo size={32} color="#fff" accent="var(--yellow)"/>
        </div>
        <div style={{position:"relative", maxWidth: 460}}>
          <div className="label-up" style={{color: "var(--yellow)", marginBottom: 18}}>Acceso ciudadano</div>
          <h1 style={{fontSize: 52, lineHeight: 1.05, fontWeight: 800, margin: 0, letterSpacing:"-.02em"}}>
            Tu acta,<br/>en un solo<br/>
            <span style={{color:"var(--yellow)"}}>lugar.</span>
          </h1>
          <p style={{marginTop: 26, color: "#a8c2c2", fontSize: 15, lineHeight: 1.6}}>
            Acceso seguro con autenticación de dos factores y cifrado de extremo a extremo. Tus datos personales nunca se comparten con terceros.
          </p>
        </div>
        <div style={{position:"relative", display:"flex", alignItems:"center", gap:10, fontSize: 12.5, color:"#86a4a5"}}>
          <Icon name="shield" size={16} color="var(--yellow)"/> Sistema certificado · Hosting AFIP Nube
        </div>
      </div>
      {/* right form panel */}
      <div style={{flex: 1, display:"flex", alignItems:"center", justifyContent:"center", padding: 40}}>
        <div style={{maxWidth: 420, width: "100%"}}>
          <button className="btn btn-ghost btn-sm" style={{marginBottom: 18, paddingLeft: 0}} onClick={() => go("home")}>
            <Icon name="chevronLeft" size={14}/> Volver al inicio
          </button>
          <div style={{fontSize: 32, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.015em"}}>Ingresá a tu cuenta</div>
          <div style={{color: "var(--ink-3)", marginTop: 6, marginBottom: 28}}>Necesitamos verificar tu identidad para mostrarte tus infracciones.</div>

          <div style={{display:"flex", flexDirection:"column", gap: 10, marginBottom: 22}}>
            <button className="btn btn-outline" style={{width:"100%", justifyContent:"center", padding: "14px"}} onClick={() => onLogin("google")}>
              <span style={{width:22, height:22, display:"inline-flex", alignItems:"center", justifyContent:"center"}}>
                <Icon name="google" size={20} color="#4285F4"/>
              </span>
              Continuar con Google
            </button>
            <button className="btn btn-outline" style={{width:"100%", justifyContent:"center", padding: "14px"}} onClick={() => onLogin("facebook")}>
              <Icon name="facebook" size={20} color="#1877F2"/>
              Continuar con Facebook
            </button>
          </div>

          <div style={{display:"flex", alignItems:"center", gap: 12, color:"var(--ink-4)", fontSize: 12.5, margin: "16px 0"}}>
            <div style={{flex:1, height:1, background:"var(--line)"}}/>
            o con tu correo
            <div style={{flex:1, height:1, background:"var(--line)"}}/>
          </div>

          <form onSubmit={(e)=>{e.preventDefault(); onLogin("email");}} style={{display:"flex", flexDirection:"column", gap: 12}}>
            <div className="field">
              <label className="field-label">Correo electrónico</label>
              <div className="input-icon-wrap">
                <Icon name="mail" size={16}/>
                <input className="input" type="email" placeholder="tu@email.com" value={email} onChange={(e)=>setEmail(e.target.value)}/>
              </div>
            </div>
            <div className="field">
              <label className="field-label">Contraseña</label>
              <div className="input-icon-wrap">
                <Icon name="lock" size={16}/>
                <input className="input" type="password" placeholder="••••••••" value={pwd} onChange={(e)=>setPwd(e.target.value)}/>
              </div>
            </div>
            <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", fontSize: 13}}>
              <label style={{display:"flex", alignItems:"center", gap: 8, color:"var(--ink-2)"}}>
                <input type="checkbox" defaultChecked/> Recordarme
              </label>
              <a style={{color:"var(--teal-700)", fontWeight: 600, cursor:"pointer"}}>¿Olvidaste tu contraseña?</a>
            </div>
            <button type="submit" className="btn btn-dark" style={{justifyContent:"center", padding: "14px", marginTop: 8}}>
              Ingresar <Icon name="arrowRight" size={16}/>
            </button>
          </form>

          <div style={{marginTop: 22, fontSize: 13, color: "var(--ink-3)", textAlign: "center"}}>
            ¿No tenés cuenta? <a style={{color:"var(--teal-700)", fontWeight: 700, cursor:"pointer"}}>Registrarme</a>
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. BÚSQUEDA
function SearchScreen({ go }) {
  const [tab, setTab] = React.useState("dni"); // dni | patente
  const [dni, setDni] = React.useState(window.MOCK.me.dni);
  const [patente, setPatente] = React.useState(window.MOCK.me.patente);
  const [loading, setLoading] = React.useState(false);

  function search(){
    setLoading(true);
    setTimeout(() => { setLoading(false); go("results"); }, 700);
  }

  return (
    <div className="fadein">
      <PublicNav go={go}/>
      <div style={{maxWidth: 720, margin: "60px auto", padding: "0 24px"}}>
        <button className="btn btn-ghost btn-sm" style={{marginBottom: 18, paddingLeft: 0}} onClick={() => go("home")}>
          <Icon name="chevronLeft" size={14}/> Volver
        </button>
        <div style={{fontSize: 40, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.02em", lineHeight: 1.1}}>
          Buscar mis infracciones
        </div>
        <p style={{color:"var(--ink-2)", fontSize: 16, marginTop: 10, marginBottom: 34}}>
          Ingresá tu DNI o patente para consultar las actas vigentes registradas a tu nombre en cualquiera de las localidades adheridas.
        </p>

        <div className="card" style={{padding: 28}}>
          <div style={{display:"flex", gap: 6, background:"var(--cream-2)", padding: 4, borderRadius: 12, marginBottom: 22}}>
            <TabBtn active={tab==="dni"} onClick={()=>setTab("dni")} icon="id" label="Buscar por DNI"/>
            <TabBtn active={tab==="patente"} onClick={()=>setTab("patente")} icon="car" label="Buscar por patente"/>
          </div>

          {tab === "dni" ? (
            <div className="field">
              <label className="field-label">Número de DNI del titular</label>
              <div className="input-icon-wrap">
                <Icon name="id" size={16}/>
                <input className="input" placeholder="00.000.000" value={dni} onChange={(e)=>setDni(e.target.value)} style={{fontFamily:"JetBrains Mono", letterSpacing:".05em"}}/>
              </div>
              <div style={{fontSize: 12.5, color:"var(--ink-3)", marginTop: 6, display:"flex", alignItems:"center", gap: 6}}>
                <Icon name="info" size={13}/> Ingresá el DNI sin puntos. Buscamos actas asociadas a tu nombre completo.
              </div>
            </div>
          ) : (
            <div className="field">
              <label className="field-label">Patente del vehículo</label>
              <div className="input-icon-wrap">
                <Icon name="car" size={16}/>
                <input className="input" placeholder="AB 123 CD" value={patente} onChange={(e)=>setPatente(e.target.value.toUpperCase())} style={{fontFamily:"JetBrains Mono", letterSpacing:".1em"}}/>
              </div>
              <div style={{fontSize: 12.5, color:"var(--ink-3)", marginTop: 6, display:"flex", alignItems:"center", gap: 6}}>
                <Icon name="info" size={13}/> Aceptamos formatos viejos (ABC 123) y nuevos (AB 123 CD).
              </div>
            </div>
          )}

          <button className="btn btn-primary btn-lg" style={{width:"100%", justifyContent:"center", marginTop: 22}} disabled={loading} onClick={search}>
            {loading ? <><Icon name="refresh" size={16} /> <span className="spin" style={{display:"inline-block"}}>⏳</span> Buscando...</> : <>Buscar infracciones <Icon name="search" size={16}/></>}
          </button>
        </div>

        <div className="card-cream" style={{marginTop: 18, padding: 20, display:"flex", gap: 14, alignItems:"flex-start"}}>
          <div style={{flexShrink:0, width: 38, height: 38, borderRadius: 10, background: "var(--yellow)", display:"flex", alignItems:"center", justifyContent:"center"}}>
            <Icon name="info" size={20} color="var(--teal-900)"/>
          </div>
          <div>
            <div style={{fontWeight: 700, color:"var(--teal-900)", marginBottom: 4}}>¿No encontrás tu infracción?</div>
            <div style={{fontSize: 13.5, color:"var(--ink-2)", lineHeight: 1.5}}>
              Las actas pueden tardar hasta 72 hs en aparecer desde el momento del hecho. Si pasó ese tiempo, comunicate con la mesa de ayuda al <b>0810-555-3742</b>.
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
}

function TabBtn({ active, onClick, icon, label }) {
  return (
    <button onClick={onClick} className="btn" style={{
      flex: 1, justifyContent: "center",
      background: active ? "var(--paper)" : "transparent",
      color: active ? "var(--teal-900)" : "var(--ink-3)",
      borderRadius: 8,
      boxShadow: active ? "var(--shadow-sm)" : "none",
      fontWeight: active ? 700 : 600,
    }}>
      <Icon name={icon} size={16}/> {label}
    </button>
  );
}

// 4. RESULTS
function ResultsScreen({ go, setActiveInf }) {
  const mine = window.MOCK.infractions.filter(i => i.infractor.dni === window.MOCK.me.dni);
  const totales = {
    abierto: mine.filter(i => i.estado !== "paid").reduce((s,i)=>s+i.montoFinal,0),
    n: mine.filter(i => i.estado !== "paid").length,
  };
  return (
    <div className="fadein">
      <PublicNav go={go}/>
      <div style={{maxWidth: 900, margin: "44px auto", padding: "0 24px"}}>
        <button className="btn btn-ghost btn-sm" style={{marginBottom: 18, paddingLeft: 0}} onClick={() => go("search")}>
          <Icon name="chevronLeft" size={14}/> Nueva búsqueda
        </button>

        <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom: 20}}>
          <div>
            <div className="label-up" style={{color:"var(--ink-3)"}}>Resultados para</div>
            <div style={{fontSize: 28, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.01em", marginTop: 4}}>
              {window.MOCK.me.nombre}
            </div>
            <div className="mono" style={{color: "var(--ink-3)", marginTop: 2}}>DNI {window.MOCK.me.dni} · {window.MOCK.me.patente}</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div className="label-up" style={{color:"var(--ink-3)"}}>Total adeudado</div>
            <div style={{fontSize: 32, fontWeight: 800, color: "var(--red)", letterSpacing:"-.01em"}}>
              <Money amount={totales.abierto}/>
            </div>
            <div style={{fontSize: 13, color: "var(--ink-3)"}}>{totales.n} infracciones abiertas</div>
          </div>
        </div>

        <div className="card-yellow" style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom: 22, padding: "16px 22px"}}>
          <div style={{display:"flex", alignItems:"center", gap: 14}}>
            <div style={{width: 38, height: 38, borderRadius: 10, background:"var(--teal-900)", display:"flex", alignItems:"center", justifyContent:"center"}}>
              <Icon name="info" size={20} color="var(--yellow)"/>
            </div>
            <div>
              <div style={{fontWeight: 700, color:"var(--teal-900)"}}>Tenés descuento del 30% disponible</div>
              <div style={{fontSize: 13, color: "var(--teal-800)"}}>Pagá antes del vencimiento voluntario y ahorrá hasta <b><Money amount={Math.round(totales.abierto*0.43)}/></b>.</div>
            </div>
          </div>
        </div>

        <div style={{display:"flex", flexDirection:"column", gap: 14}}>
          {mine.map((inf, i) => (
            <div key={inf.id} className="card lift" style={{padding: 20, cursor:"pointer"}} onClick={() => { setActiveInf(inf); go("detail"); }}>
              <div style={{display:"flex", gap: 18, alignItems:"center"}}>
                <div style={{flexShrink: 0, width: 56, height: 56, borderRadius: 12, background: "var(--teal-50)", display:"flex", alignItems:"center", justifyContent:"center"}}>
                  <TipoIcon code={inf.tipo.code} size={28} color="var(--teal-700)"/>
                </div>
                <div style={{flex: 1, minWidth: 0}}>
                  <div style={{display:"flex", alignItems:"center", gap: 10, marginBottom: 4}}>
                    <span className="mono" style={{fontSize: 12, color:"var(--ink-3)", fontWeight: 600}}>{inf.acta}</span>
                    <StatusBadge estado={inf.estado}/>
                    {inf.descuentoActivo && inf.estado === "pending" && <span className="badge badge-discount"><Icon name="check" size={11}/> Pago voluntario −{inf.descuentoPct}%</span>}
                  </div>
                  <div style={{fontWeight: 700, fontSize: 17, color:"var(--teal-900)", marginBottom: 4}}>{inf.tipo.label}</div>
                  <div style={{fontSize: 13, color:"var(--ink-3)", display:"flex", gap: 12}}>
                    <span><Icon name="pin" size={12}/> {inf.localidad} · {inf.direccion}</span>
                    <span><Icon name="calendar" size={12}/> {window.MOCK.fmtDateTime(inf.fecha)}</span>
                  </div>
                </div>
                <div style={{textAlign:"right", minWidth: 140}}>
                  {inf.descuentoActivo && inf.estado === "pending" && (
                    <div className="mono" style={{fontSize: 12, color:"var(--ink-3)", textDecoration: "line-through"}}>
                      <Money amount={inf.montoBase} dim/>
                    </div>
                  )}
                  <div style={{fontSize: 22, fontWeight: 800, color: inf.estado==="paid" ? "var(--green)" : "var(--teal-900)", letterSpacing:"-.01em"}}>
                    <Money amount={inf.montoFinal}/>
                  </div>
                  <button className="btn btn-dark btn-sm" style={{marginTop: 6}}>Ver detalle <Icon name="chevronRight" size={13}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="card-cream" style={{marginTop: 22, padding: 18, fontSize: 13, color: "var(--ink-2)", display:"flex", gap: 10, alignItems:"center"}}>
          <Icon name="info" size={16} color="var(--teal-700)"/>
          Si considerás que alguna infracción no corresponde, podés iniciar un reclamo desde el detalle del acta. Tenés hasta 30 días desde la fecha del hecho.
        </div>
      </div>
      <Footer/>
    </div>
  );
}

// 5. DETAIL
function DetailScreen({ go, inf, setActiveInf }) {
  const [showReclamo, setShowReclamo] = React.useState(false);
  if (!inf) { return <div>Sin acta seleccionada</div>; }

  return (
    <div className="fadein">
      <PublicNav go={go}/>
      <div style={{maxWidth: 1080, margin: "32px auto", padding: "0 24px"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom: 18}}>
          <button className="btn btn-ghost btn-sm" style={{paddingLeft: 0}} onClick={() => go("results")}>
            <Icon name="chevronLeft" size={14}/> Volver al listado
          </button>
          <div className="mono" style={{fontSize: 12.5, color: "var(--ink-3)"}}>
            Expediente <b style={{color:"var(--teal-900)"}}>{inf.id}</b> · Acta <b style={{color:"var(--teal-900)"}}>{inf.acta}</b>
          </div>
        </div>

        <div style={{display:"grid", gridTemplateColumns: "1.5fr 1fr", gap: 22}}>
          <div style={{display:"flex", flexDirection:"column", gap: 16}}>
            {/* Header card */}
            <div className="card">
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap: 20}}>
                <div style={{display:"flex", gap: 16, alignItems:"flex-start"}}>
                  <div style={{width: 64, height: 64, borderRadius: 14, background:"var(--teal-50)", display:"flex", alignItems:"center", justifyContent:"center"}}>
                    <TipoIcon code={inf.tipo.code} size={32}/>
                  </div>
                  <div>
                    <div style={{display:"flex", alignItems:"center", gap: 10, marginBottom: 6}}>
                      <StatusBadge estado={inf.estado}/>
                      {inf.descuentoActivo && inf.estado === "pending" && <span className="badge badge-discount"><Icon name="check" size={11}/> −{inf.descuentoPct}% pago voluntario</span>}
                    </div>
                    <div style={{fontSize: 24, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.01em"}}>{inf.tipo.label}</div>
                    <div style={{color:"var(--ink-3)", fontSize: 14, marginTop: 2}}>{inf.localidad} · {window.MOCK.fmtDateTime(inf.fecha)}</div>
                  </div>
                </div>
                {inf.estado === "pending" && (
                  <div style={{textAlign:"right"}}>
                    <div className="label-up" style={{color:"var(--ink-3)"}}>Vence el</div>
                    <div style={{fontWeight: 700, color: "var(--amber)"}}>{window.MOCK.fmtDate(inf.vencimientoVoluntario)}</div>
                  </div>
                )}
              </div>
            </div>

            {/* Evidencia */}
            <Card title="Registro fotográfico" action={<span className="badge badge-neutral"><Icon name="camera" size={11}/> {inf.evidencia.sello}-IMG</span>}>
              <PhotoEvidence height={280} label={`Cámara fija · ${inf.direccion}`} time={window.MOCK.fmtDateTime(inf.fecha)} patente={inf.vehiculo.patente}/>
            </Card>

            {/* Mapa */}
            <Card title="Ubicación del hecho" action={<button className="btn btn-ghost btn-sm"><Icon name="map" size={14}/> Ver en Google Maps</button>}>
              <SimMap height={260} address={`${inf.direccion}, ${inf.localidad}`} lat={inf.lat} lng={inf.lng}/>
            </Card>

            {/* Acta digital */}
            <Card title="Acta digital" action={
              <button className="btn btn-ghost btn-sm" onClick={() => alert("Simulación: se descargaría el PDF")}><Icon name="download" size={14}/> Descargar PDF</button>
            }>
              <ActaDigital inf={inf}/>
            </Card>
          </div>

          {/* Right column */}
          <div style={{display:"flex", flexDirection:"column", gap: 16}}>
            {/* Pago / monto */}
            {inf.estado !== "paid" ? (
              <div className="card-teal" style={{padding: 24}}>
                <div className="label-up" style={{color:"#86a4a5"}}>Monto a abonar</div>
                {inf.descuentoActivo && (
                  <div className="mono" style={{fontSize: 14, color:"#86a4a5", textDecoration:"line-through", marginTop: 4}}>
                    <Money amount={inf.montoBase} dim/>
                  </div>
                )}
                <div style={{fontSize: 42, fontWeight: 800, letterSpacing:"-.025em", marginTop: 4, color:"#fff"}}>
                  <Money amount={inf.montoFinal}/>
                </div>
                {inf.descuentoActivo && (
                  <div style={{background: "var(--yellow)", color:"var(--teal-900)", padding: "8px 12px", borderRadius: 8, fontSize: 13, fontWeight: 700, marginTop: 14, display:"flex", alignItems:"center", gap: 8}}>
                    <Icon name="check" size={14}/> Ahorrás <Money amount={inf.montoBase - inf.montoFinal}/> con pago voluntario
                  </div>
                )}
                <div style={{marginTop: 18, fontSize: 13, color:"#a8c2c2", display:"flex", alignItems:"center", gap: 8}}>
                  <Icon name="clock" size={14} color="var(--yellow)"/>
                  Tenés hasta el <b style={{color:"#fff"}}>{window.MOCK.fmtDate(inf.vencimientoVoluntario)}</b> para abonar con descuento.
                </div>
                <button className="btn btn-primary btn-lg" style={{width:"100%", justifyContent:"center", marginTop: 22}} onClick={() => go("payment")}>
                  Pagar con Mercado Pago <Icon name="arrowRight" size={16}/>
                </button>
                <div style={{display:"flex", gap: 8, marginTop: 12}}>
                  <button className="btn btn-ghost btn-sm" style={{flex: 1, color:"#fff", justifyContent:"center", background:"rgba(255,255,255,.06)"}} onClick={() => alert("PDF descargado")}>
                    <Icon name="download" size={14}/> Acta
                  </button>
                  <button className="btn btn-ghost btn-sm" style={{flex: 1, color:"#fff", justifyContent:"center", background:"rgba(255,255,255,.06)"}} onClick={()=>setShowReclamo(true)}>
                    <Icon name="warning" size={14}/> Reclamar
                  </button>
                </div>
              </div>
            ) : (
              <div className="card" style={{padding: 24, borderColor:"var(--green)"}}>
                <div style={{display:"flex", alignItems:"center", gap: 10, color:"var(--green)", fontWeight: 700, marginBottom: 8}}>
                  <Icon name="check" size={20}/> Pagada
                </div>
                <div>El acta fue saldada el <b>{window.MOCK.fmtDate(inf.fecha)}</b>.</div>
                <button className="btn btn-success" style={{width:"100%", marginTop: 14, justifyContent:"center"}}><Icon name="download" size={14}/> Descargar comprobante</button>
              </div>
            )}

            <Card title="Datos del infractor">
              <dl className="dl">
                <dt>Nombre</dt><dd>{inf.infractor.nombre}</dd>
                <dt>DNI</dt><dd className="mono">{inf.infractor.dni}</dd>
                <dt>Domicilio</dt><dd style={{fontWeight: 500, color:"var(--ink-2)"}}>{window.MOCK.me.domicilio}</dd>
              </dl>
            </Card>

            <Card title="Datos del vehículo">
              <dl className="dl">
                <dt>Patente</dt><dd className="mono">{inf.vehiculo.patente}</dd>
                <dt>Marca / Modelo</dt><dd>{inf.vehiculo.marca}</dd>
                <dt>Color</dt><dd>{inf.vehiculo.color}</dd>
              </dl>
            </Card>

            <Card title="Resumen económico">
              <div style={{display:"flex", flexDirection:"column", gap: 8, fontSize: 14}}>
                <Row k="Monto original" v={<Money amount={inf.montoBase}/>}/>
                {inf.descuentoActivo && <Row k={`Descuento (-${inf.descuentoPct}%)`} v={<span style={{color:"var(--green)"}}>− <Money amount={inf.montoBase - inf.montoFinal}/></span>}/>}
                <div style={{height:1, background:"var(--line)", margin:"4px 0"}}/>
                <Row k={<b>Monto final</b>} v={<b><Money amount={inf.montoFinal}/></b>} big/>
              </div>
            </Card>
          </div>
        </div>
      </div>

      <Modal open={showReclamo} onClose={()=>setShowReclamo(false)} title="Solicitar revisión del acta"
        footer={<>
          <button className="btn btn-ghost" onClick={()=>setShowReclamo(false)}>Cancelar</button>
          <button className="btn btn-dark" onClick={()=>{ setShowReclamo(false); alert("Reclamo iniciado. Recibirás novedades por correo.");}}>Enviar reclamo</button>
        </>}
      >
        <div style={{fontSize: 14, color:"var(--ink-2)", marginBottom: 16}}>
          Tu reclamo será revisado por la autoridad competente. El acta quedará en estado <b>En revisión</b> y no devengará intereses hasta tener resolución.
        </div>
        <div className="field" style={{marginBottom: 12}}>
          <label className="field-label">Motivo</label>
          <select className="select">
            <option>Error en la identificación del vehículo</option>
            <option>No conducía en ese momento</option>
            <option>Foto poco clara</option>
            <option>Acta duplicada</option>
            <option>Otro motivo</option>
          </select>
        </div>
        <div className="field">
          <label className="field-label">Descripción</label>
          <textarea className="input" rows="4" placeholder="Contanos qué ocurrió..." style={{resize:"vertical"}}/>
        </div>
      </Modal>
      <Footer/>
    </div>
  );
}

function Row({ k, v, big }) {
  return (
    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
      <div style={{color:"var(--ink-3)", fontSize: big ? 14 : 13}}>{k}</div>
      <div style={{fontSize: big ? 18 : 14}}>{v}</div>
    </div>
  );
}

// 6. PAYMENT
function PaymentScreen({ go, inf }) {
  const [paying, setPaying] = React.useState(false);
  function pay(){
    setPaying(true);
    setTimeout(() => {
      setPaying(false);
      go("confirm");
    }, 1800);
  }
  return (
    <div className="fadein">
      <PublicNav go={go}/>
      <div style={{maxWidth: 880, margin: "40px auto", padding: "0 24px"}}>
        <button className="btn btn-ghost btn-sm" style={{marginBottom: 18, paddingLeft: 0}} onClick={() => go("detail")}>
          <Icon name="chevronLeft" size={14}/> Volver al detalle
        </button>

        <div className="steps" style={{marginBottom: 28}}>
          <div className="step done"><span className="num"><Icon name="check" size={14}/></span><span className="lbl">Revisar</span></div>
          <div className="step-bar done"/>
          <div className="step active"><span className="num">2</span><span className="lbl">Pagar</span></div>
          <div className="step-bar"/>
          <div className="step"><span className="num">3</span><span className="lbl">Confirmación</span></div>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1.2fr .8fr", gap: 22}}>
          <div>
            <div style={{fontSize: 28, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.015em", marginBottom: 4}}>Confirmá el pago</div>
            <div style={{color:"var(--ink-3)", marginBottom: 22}}>Vas a ser redirigido a la pasarela segura de Mercado Pago.</div>

            <Card title="Medio de pago">
              <div className="card" style={{padding: 16, display:"flex", alignItems:"center", gap: 14, borderColor:"var(--teal-700)", borderWidth: 2, background:"var(--teal-50)"}}>
                <div style={{width: 48, height: 32, background:"#009ee3", borderRadius: 6, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize: 11, fontWeight: 800, letterSpacing:".05em"}}>MP</div>
                <div style={{flex: 1}}>
                  <div style={{fontWeight: 700, color:"var(--teal-900)"}}>Mercado Pago</div>
                  <div style={{fontSize: 12.5, color: "var(--ink-3)"}}>Tarjeta de crédito, débito, dinero en cuenta, transferencia, Rapipago/PagoFácil</div>
                </div>
                <Icon name="check" size={20} color="var(--green)"/>
              </div>
              <div style={{marginTop: 14, fontSize: 13, color:"var(--ink-3)", display:"flex", alignItems:"center", gap: 8}}>
                <Icon name="shield" size={14} color="var(--teal-700)"/> Pago 100% seguro · Conexión cifrada TLS 1.3
              </div>
            </Card>

            <Card title="Datos del titular del pago" style={{marginTop: 16}}>
              <div style={{display:"grid", gridTemplateColumns: "1fr 1fr", gap: 12}}>
                <div className="field">
                  <label className="field-label">Email para comprobante</label>
                  <input className="input" defaultValue={window.MOCK.me.email}/>
                </div>
                <div className="field">
                  <label className="field-label">Teléfono</label>
                  <input className="input" defaultValue={window.MOCK.me.telefono}/>
                </div>
              </div>
              <label style={{display:"flex", alignItems:"flex-start", gap: 8, marginTop: 14, fontSize: 13, color:"var(--ink-2)"}}>
                <input type="checkbox" defaultChecked style={{marginTop: 3}}/>
                <span>Acepto los <a style={{color:"var(--teal-700)", fontWeight: 700}}>términos y condiciones</a> y autorizo el procesamiento del pago a favor del Municipio de {inf.localidad}.</span>
              </label>
            </Card>

            <button className="btn btn-primary btn-lg" style={{width:"100%", justifyContent:"center", marginTop: 22}} disabled={paying} onClick={pay}>
              {paying ? <>Procesando pago...</> : <>Confirmar pago de <Money amount={inf.montoFinal}/> <Icon name="arrowRight" size={16}/></>}
            </button>
            {paying && (
              <div style={{marginTop: 14, padding: 14, background:"var(--cream-2)", borderRadius: 10, fontSize: 13.5, color:"var(--ink-2)", display:"flex", alignItems:"center", gap: 12}}>
                <div className="spin" style={{width:18, height:18, border:"2.5px solid var(--teal-700)", borderTopColor:"transparent", borderRadius:"50%"}}/>
                Estamos confirmando tu pago con Mercado Pago. No cierres esta ventana.
              </div>
            )}
          </div>

          <div>
            <Card title="Resumen del acta">
              <div style={{display:"flex", gap: 10, alignItems:"flex-start", marginBottom: 14}}>
                <div style={{width: 40, height: 40, borderRadius: 10, background:"var(--teal-50)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink: 0}}>
                  <TipoIcon code={inf.tipo.code} size={22}/>
                </div>
                <div>
                  <div className="mono" style={{fontSize: 11, color:"var(--ink-3)"}}>{inf.acta}</div>
                  <div style={{fontWeight: 700, color: "var(--teal-900)"}}>{inf.tipo.label}</div>
                  <div style={{fontSize: 12.5, color:"var(--ink-3)"}}>{inf.localidad} · {window.MOCK.fmtDate(inf.fecha)}</div>
                </div>
              </div>
              <div className="divider"/>
              <div style={{display:"flex", flexDirection:"column", gap: 8, fontSize: 14}}>
                <Row k="Monto original" v={<Money amount={inf.montoBase}/>}/>
                {inf.descuentoActivo && <Row k={`Descuento (-${inf.descuentoPct}%)`} v={<span style={{color:"var(--green)"}}>− <Money amount={inf.montoBase - inf.montoFinal}/></span>}/>}
                <Row k="Comisión" v={<Money amount={0}/>}/>
                <div className="divider" style={{margin: "4px 0"}}/>
                <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline"}}>
                  <div style={{fontWeight: 700, color:"var(--teal-900)"}}>Total a pagar</div>
                  <div style={{fontSize: 26, fontWeight: 800, color:"var(--teal-900)"}}><Money amount={inf.montoFinal}/></div>
                </div>
              </div>
            </Card>

            <div className="card-cream" style={{marginTop: 14, padding: 16, fontSize: 13, color:"var(--ink-2)", lineHeight: 1.5, display:"flex", gap: 10}}>
              <Icon name="info" size={16} color="var(--teal-700)"/>
              Una vez realizado, el pago se acredita en máximo 24 hs. Recibirás el comprobante en <b>{window.MOCK.me.email}</b>.
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
  );
}

// 7. CONFIRMATION
function ConfirmScreen({ go, inf }) {
  const opNum = "MP-" + (Math.floor(Math.random()*900000) + 100000);
  return (
    <div className="fadein">
      <PublicNav go={go}/>
      <div style={{maxWidth: 720, margin: "60px auto", padding: "0 24px", textAlign:"center"}}>
        <div className="pop" style={{width: 88, height: 88, borderRadius: "50%", background: "var(--green)", margin: "0 auto 22px", display:"flex", alignItems:"center", justifyContent:"center", boxShadow: "0 12px 32px -8px rgba(47,125,74,.4)"}}>
          <Icon name="check" size={42} color="#fff" strokeWidth={3}/>
        </div>
        <div className="label-up" style={{color:"var(--green)"}}>Pago aprobado</div>
        <h1 style={{fontSize: 40, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.015em", margin: "8px 0 10px"}}>¡Listo, {window.MOCK.me.nombre.split(" ")[0]}!</h1>
        <p style={{color:"var(--ink-2)", fontSize: 16, maxWidth: 460, margin: "0 auto"}}>
          Tu pago fue procesado correctamente. Enviamos el comprobante a <b>{window.MOCK.me.email}</b>.
        </p>

        <div className="card" style={{marginTop: 32, padding: 28, textAlign:"left"}}>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", paddingBottom: 16, borderBottom:"1px dashed var(--line)"}}>
            <div>
              <div className="label-up" style={{color:"var(--ink-3)"}}>Comprobante</div>
              <div className="mono" style={{fontWeight: 700, fontSize: 18, color:"var(--teal-900)", marginTop: 2}}>{opNum}</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div className="label-up" style={{color:"var(--ink-3)"}}>Fecha</div>
              <div style={{fontWeight: 700}}>{window.MOCK.fmtDateTime(window.MOCK.today)}</div>
            </div>
          </div>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap: 14, padding: "16px 0", borderBottom:"1px dashed var(--line)"}}>
            <Row k="Acta" v={<span className="mono">{inf.acta}</span>}/>
            <Row k="Tipo" v={inf.tipo.label}/>
            <Row k="Infractor" v={inf.infractor.nombre}/>
            <Row k="Localidad" v={inf.localidad}/>
            <Row k="Medio" v="Mercado Pago"/>
            <Row k="Estado" v={<span className="badge badge-paid"><span className="dot"></span>Acreditado</span>}/>
          </div>
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline", paddingTop: 16}}>
            <div style={{fontWeight: 700, color:"var(--teal-900)"}}>Total abonado</div>
            <div style={{fontSize: 28, fontWeight: 800, color:"var(--green)"}}><Money amount={inf.montoFinal}/></div>
          </div>
        </div>

        <div style={{display:"flex", gap: 10, marginTop: 22, justifyContent:"center", flexWrap: "wrap"}}>
          <button className="btn btn-dark" onClick={() => alert("PDF descargado")}><Icon name="receipt" size={16}/> Descargar comprobante</button>
          <button className="btn btn-outline" onClick={() => alert("Acta descargada")}><Icon name="download" size={16}/> Descargar acta</button>
        </div>
        <div style={{marginTop: 28}}>
          <button className="btn btn-ghost" onClick={() => go("results")}>Ver mis infracciones</button>
          <button className="btn btn-ghost" onClick={() => go("home")}>Volver al inicio</button>
        </div>
      </div>
      <Footer/>
    </div>
  );
}

Object.assign(window, {
  HomeScreen, LoginScreen, SearchScreen, ResultsScreen, DetailScreen, PaymentScreen, ConfirmScreen,
});
