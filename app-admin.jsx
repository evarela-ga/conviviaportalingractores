// === ADMIN PANEL ===

function AdminSidebar({ go, current }) {
  const items = [
    { id: "admin-dashboard", icon: "home", label: "Dashboard" },
    { id: "admin-infractions", icon: "list", label: "Infracciones" },
    { id: "admin-payments", icon: "money", label: "Pagos" },
    { id: "admin-reports", icon: "chart", label: "Reportes" },
  ];
  const items2 = [
    { id: "admin-settings", icon: "settings", label: "Configuración" },
    { id: "admin-users", icon: "users", label: "Usuarios" },
  ];
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <EricLogo size={26} color="#fff" accent="var(--yellow)" variant="full"/>
        <div style={{marginTop: 12, padding: "8px 10px", background:"rgba(255,255,255,.05)", borderRadius: 8, fontSize: 12}}>
          <div style={{color:"#86a4a5", letterSpacing:".08em", textTransform:"uppercase", fontSize: 10, fontWeight: 700}}>Entidad activa</div>
          <div style={{color:"#fff", fontWeight: 700, marginTop: 2}}>Mun. Villa del Rosario</div>
        </div>
      </div>

      <div className="sidebar-section">Gestión</div>
      {items.map(i => (
        <div key={i.id} className={`sidebar-item ${current===i.id?"active":""}`} onClick={() => go(i.id)}>
          <Icon name={i.icon} size={17}/> {i.label}
        </div>
      ))}

      <div className="sidebar-section">Sistema</div>
      {items2.map(i => (
        <div key={i.id} className={`sidebar-item ${current===i.id?"active":""}`} onClick={() => go(i.id)}>
          <Icon name={i.icon} size={17}/> {i.label}
        </div>
      ))}

      <div style={{flex: 1}}/>
      <div style={{padding: 12, background: "rgba(255,255,255,.04)", borderRadius: 10, color: "#a8c2c2", fontSize: 12.5}}>
        <div style={{display:"flex", alignItems:"center", gap: 10, marginBottom: 8}}>
          <div style={{width: 32, height: 32, borderRadius:"50%", background:"var(--yellow)", color:"var(--teal-900)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:800}}>R</div>
          <div>
            <div style={{color:"#fff", fontWeight: 700, fontSize: 13}}>Rocío Méndez</div>
            <div style={{fontSize: 11}}>Administradora</div>
          </div>
        </div>
        <button className="btn btn-ghost btn-xs" style={{color:"#a8c2c2", padding: "4px 0"}} onClick={() => go("home")}>
          <Icon name="logout" size={12}/> Cerrar sesión
        </button>
      </div>
    </aside>
  );
}

function AdminHeader({ title, crumbs, action }) {
  return (
    <div className="admin-header">
      <div>
        {crumbs && (
          <div className="crumbs">
            {crumbs.map((c, i) => (
              <React.Fragment key={i}>
                <span>{c}</span>
                {i < crumbs.length-1 && <span className="sep">/</span>}
              </React.Fragment>
            ))}
          </div>
        )}
        <div style={{fontSize: 24, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.015em", marginTop: 2}}>{title}</div>
      </div>
      <div style={{display:"flex", alignItems:"center", gap: 12}}>
        <div className="input-icon-wrap" style={{width: 280}}>
          <Icon name="search" size={16}/>
          <input className="input" placeholder="Buscar acta, DNI, patente..." style={{padding: "9px 14px 9px 38px", fontSize: 14}}/>
        </div>
        <button className="btn btn-ghost btn-icon-only" style={{position:"relative"}}>
          <Icon name="bell" size={18} color="var(--teal-900)"/>
          <span style={{position:"absolute", top: 4, right: 4, width: 8, height: 8, borderRadius:"50%", background:"var(--red)"}}/>
        </button>
        {action}
      </div>
    </div>
  );
}

// 1. ADMIN LOGIN
function AdminLoginScreen({ go, onLogin }) {
  return (
    <div className="fadein" style={{minHeight: "100vh", background:"var(--teal-900)", display:"flex", alignItems:"center", justifyContent:"center", padding: 24, position:"relative", overflow:"hidden"}}>
      <div style={{position:"absolute", inset: 0, background:"radial-gradient(700px 400px at 30% 30%, rgba(245,208,32,.10), transparent), radial-gradient(500px 300px at 80% 80%, rgba(63,138,139,.18), transparent)"}}></div>

      <div style={{display:"grid", gridTemplateColumns: "1fr 1fr", maxWidth: 920, width: "100%", background: "var(--paper)", borderRadius: 28, overflow: "hidden", boxShadow:"var(--shadow-lg)", position:"relative"}}>
        <div style={{padding: 48, background: "linear-gradient(160deg, var(--cream-2), var(--cream))", borderRight:"1px solid var(--line)"}}>
          <EricLogo size={30}/>
          <div style={{marginTop: 48}}>
            <div className="label-up" style={{color:"var(--teal-700)"}}>Panel administrativo</div>
            <h1 style={{fontSize: 38, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.02em", lineHeight: 1.05, margin: "10px 0 14px"}}>
              Gestión<br/>institucional<br/>
              <span style={{color: "var(--yellow)"}}>centralizada.</span>
            </h1>
            <p style={{color:"var(--ink-2)", fontSize: 14.5, lineHeight: 1.55}}>
              Acceso restringido para personal autorizado de los municipios adheridos. El uso indebido será sancionado.
            </p>
          </div>
          <div style={{marginTop: 40, display:"flex", flexDirection:"column", gap: 8, fontSize: 12.5, color:"var(--ink-3)"}}>
            <div style={{display:"flex", alignItems:"center", gap: 8}}><Icon name="shield" size={14} color="var(--teal-700)"/> Cifrado AES-256 · MFA obligatorio</div>
            <div style={{display:"flex", alignItems:"center", gap: 8}}><Icon name="file" size={14} color="var(--teal-700)"/> Registro auditable de acciones</div>
            <div style={{display:"flex", alignItems:"center", gap: 8}}><Icon name="check" size={14} color="var(--teal-700)"/> Compatible con firma digital AFIP</div>
          </div>
        </div>
        <div style={{padding: 48, display:"flex", flexDirection:"column", justifyContent:"center"}}>
          <button className="btn btn-ghost btn-sm" style={{alignSelf:"flex-start", marginBottom: 18, paddingLeft: 0}} onClick={() => go("home")}>
            <Icon name="chevronLeft" size={14}/> Volver al portal público
          </button>
          <div style={{fontSize: 24, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.01em"}}>Iniciar sesión</div>
          <div style={{color:"var(--ink-3)", marginBottom: 26, marginTop: 4}}>Ingresá con tu cuenta institucional.</div>
          <form onSubmit={(e)=>{e.preventDefault(); onLogin();}} style={{display:"flex", flexDirection:"column", gap: 14}}>
            <div className="field">
              <label className="field-label">Correo institucional</label>
              <div className="input-icon-wrap">
                <Icon name="mail" size={16}/>
                <input className="input" type="email" defaultValue="rmendez@villadelrosario.gob.ar"/>
              </div>
            </div>
            <div className="field">
              <label className="field-label">Contraseña</label>
              <div className="input-icon-wrap">
                <Icon name="lock" size={16}/>
                <input className="input" type="password" defaultValue="••••••••••••"/>
              </div>
            </div>
            <div className="field">
              <label className="field-label">Entidad</label>
              <select className="select">
                <option>Municipio de Villa del Rosario</option>
                <option>Municipio de Río Primero</option>
                <option>Municipio de Santiago Temple</option>
              </select>
            </div>
            <button type="submit" className="btn btn-dark" style={{justifyContent:"center", padding: "14px", marginTop: 6}}>
              Acceder al panel <Icon name="arrowRight" size={16}/>
            </button>
            <div style={{textAlign: "center", fontSize: 13, color: "var(--ink-3)", marginTop: 4}}>
              <a style={{color:"var(--teal-700)", fontWeight: 700, cursor:"pointer"}}>¿Necesitás ayuda para ingresar?</a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// 2. DASHBOARD
function AdminDashboard({ go }) {
  const k = window.MOCK.kpi;
  const porLocalidad = (function(){
    const counts = {};
    window.MOCK.infractions.forEach(i => { counts[i.localidad] = (counts[i.localidad]||0) + 1; });
    return Object.entries(counts).map(([label, value]) => ({ label, value }));
  })();
  const porTipo = (function(){
    const counts = {};
    window.MOCK.infractions.forEach(i => { counts[i.tipo.label] = (counts[i.tipo.label]||0) + 1; });
    return Object.entries(counts).sort((a,b) => b[1]-a[1]).slice(0, 5).map(([label, value]) => ({ label, value }));
  })();

  return (
    <div className="admin">
      <AdminSidebar go={go} current="admin-dashboard"/>
      <div className="admin-main">
        <AdminHeader
          title="Resumen general"
          crumbs={["Inicio", "Dashboard"]}
          action={<>
            <select className="select" style={{padding:"8px 12px", fontSize: 13, width: "auto"}}>
              <option>Mayo 2026</option>
              <option>Abril 2026</option>
              <option>Marzo 2026</option>
            </select>
            <button className="btn btn-dark btn-sm"><Icon name="download" size={14}/> Exportar</button>
          </>}
        />
        <div className="admin-body fadein">
          {/* KPI row */}
          <div className="kpi-grid">
            <KPI label="Infracciones generadas" value={k.total} delta="+ 12,4%" up icon="list" tint="teal"/>
            <KPI label="Pendientes de pago" value={k.pend} delta="-3,1%" up={false} icon="clock" tint="amber"/>
            <KPI label="Pagadas (mes)" value={k.paid} delta="+ 8,9%" up icon="check" tint="green"/>
            <KPI label="Vencidas" value={k.exp} delta="+ 1,2%" up={false} icon="warning" tint="red"/>
          </div>

          <div style={{display:"grid", gridTemplateColumns: "2fr 1fr", gap: 16, marginTop: 16}}>
            <Card title="Recaudación mensual" action={
              <div style={{display:"flex", gap: 6}}>
                <button className="btn btn-ghost btn-xs" style={{background:"var(--cream-2)", fontWeight:700}}>Importe</button>
                <button className="btn btn-ghost btn-xs">Cantidad</button>
              </div>
            }>
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom: 12}}>
                <div>
                  <div style={{fontSize: 32, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.015em"}}>{window.MOCK.fmtMoney(k.recaudado)}</div>
                  <div style={{fontSize: 13, color: "var(--ink-3)"}}>Recaudación acumulada del mes</div>
                </div>
                <div style={{display:"flex", gap: 16}}>
                  <Legend color="var(--teal-700)" label="Recaudado"/>
                  <Legend color="var(--yellow)" label="Mes actual"/>
                </div>
              </div>
              <BarChart
                data={window.MOCK.mensual.map(m => ({label: m.mes, value: m.r}))}
                accentIdx={5}
                valueFmt={(v) => "$" + (v/1000).toFixed(0) + "k"}
              />
            </Card>

            <Card title="Estado de actas">
              <div style={{display:"flex", alignItems:"center", justifyContent:"center", marginBottom: 14}}>
                <Donut segments={[
                  { value: k.paid, color: "var(--green)" },
                  { value: k.pend, color: "var(--amber)" },
                  { value: k.exp, color: "var(--red)" },
                  { value: k.rev, color: "var(--blue)" },
                ]} size={150}/>
              </div>
              <div style={{display:"flex", flexDirection:"column", gap: 8}}>
                <DonutLegend color="var(--green)" label="Pagadas" value={k.paid}/>
                <DonutLegend color="var(--amber)" label="Pendientes" value={k.pend}/>
                <DonutLegend color="var(--red)" label="Vencidas" value={k.exp}/>
                <DonutLegend color="var(--blue)" label="En revisión" value={k.rev}/>
              </div>
            </Card>
          </div>

          {/* Bottom row */}
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap: 16, marginTop: 16}}>
            <Card title="Infracciones por localidad">
              {porLocalidad.map((l, i) => {
                const max = Math.max(...porLocalidad.map(x=>x.value));
                return (
                  <div key={i} style={{marginBottom: 14}}>
                    <div style={{display:"flex", justifyContent:"space-between", fontSize: 13, marginBottom: 5}}>
                      <span style={{fontWeight: 600, color:"var(--teal-900)"}}>{l.label}</span>
                      <span className="mono" style={{color:"var(--ink-3)", fontWeight: 600}}>{l.value}</span>
                    </div>
                    <div style={{height: 8, background:"var(--cream-2)", borderRadius: 4, overflow:"hidden"}}>
                      <div style={{height:"100%", width: (l.value/max*100)+"%", background:"var(--teal-700)", borderRadius: 4}}/>
                    </div>
                  </div>
                );
              })}
            </Card>

            <Card title="Top tipos de infracción">
              {porTipo.map((t, i) => {
                const max = Math.max(...porTipo.map(x=>x.value));
                return (
                  <div key={i} style={{marginBottom: 12}}>
                    <div style={{display:"flex", justifyContent:"space-between", fontSize: 13, marginBottom: 5}}>
                      <span style={{color:"var(--teal-900)", fontWeight: 600}}>{t.label}</span>
                      <span className="mono" style={{color:"var(--ink-3)", fontWeight:600}}>{t.value}</span>
                    </div>
                    <div style={{height: 8, background:"var(--cream-2)", borderRadius: 4, overflow:"hidden"}}>
                      <div style={{height:"100%", width: (t.value/max*100)+"%", background:"var(--yellow)", borderRadius: 4}}/>
                    </div>
                  </div>
                );
              })}
            </Card>

            <Card title="Indicadores clave">
              <Indicator label="Monto pendiente de cobro" value={window.MOCK.fmtMoney(k.pendienteCobro)} delta="-4,2%" up/>
              <div className="divider"/>
              <Indicator label="Pago voluntario" value="64%" delta="+ 5,1%" up/>
              <div className="divider"/>
              <Indicator label="Tiempo promedio de pago" value="3,4 días" delta="-0,8d" up/>
              <div className="divider"/>
              <Indicator label="Reclamos abiertos" value="7" delta="+2" up={false}/>
            </Card>
          </div>

          {/* Recent activity */}
          <div style={{marginTop: 16}}>
            <Card title="Últimas actas registradas" action={
              <button className="btn btn-ghost btn-sm" onClick={() => go("admin-infractions")}>Ver todas <Icon name="arrowRight" size={13}/></button>
            }>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Acta</th>
                    <th>Tipo</th>
                    <th>Localidad</th>
                    <th>Infractor</th>
                    <th>Fecha</th>
                    <th>Monto</th>
                    <th>Estado</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {window.MOCK.infractions.slice(0, 6).map(inf => (
                    <tr key={inf.id}>
                      <td className="mono" style={{fontWeight: 700, color:"var(--teal-900)"}}>{inf.acta}</td>
                      <td>{inf.tipo.label}</td>
                      <td>{inf.localidad}</td>
                      <td>{inf.infractor.nombre}</td>
                      <td className="mono" style={{color:"var(--ink-3)"}}>{window.MOCK.fmtDate(inf.fecha)}</td>
                      <td><Money amount={inf.montoFinal}/></td>
                      <td><StatusBadge estado={inf.estado} size="sm"/></td>
                      <td><button className="btn btn-ghost btn-xs"><Icon name="eye" size={13}/></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function KPI({ label, value, delta, up, icon, tint }) {
  const tints = {
    teal: { bg: "var(--teal-50)", c: "var(--teal-700)" },
    green: { bg: "var(--green-soft)", c: "var(--green)" },
    amber: { bg: "var(--amber-soft)", c: "var(--amber)" },
    red: { bg: "var(--red-soft)", c: "var(--red)" },
  };
  const t = tints[tint] || tints.teal;
  return (
    <div className="kpi">
      <div style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
        <div className="kpi-label">{label}</div>
        <div style={{width: 32, height: 32, borderRadius: 10, background: t.bg, color: t.c, display:"flex", alignItems:"center", justifyContent:"center"}}>
          <Icon name={icon} size={16}/>
        </div>
      </div>
      <div className="kpi-value">{typeof value === "number" ? value.toLocaleString("es-AR") : value}</div>
      <div className={`kpi-delta ${up ? "up" : "down"}`}>
        {up ? "↑" : "↓"} {delta} <span style={{color:"var(--ink-3)", fontWeight: 500}}>vs mes anterior</span>
      </div>
    </div>
  );
}

function Legend({ color, label }) {
  return (
    <div style={{display:"flex", alignItems:"center", gap: 6, fontSize: 12, color: "var(--ink-3)", fontWeight: 600}}>
      <span style={{width: 10, height: 10, borderRadius: 2, background: color}}/> {label}
    </div>
  );
}

function DonutLegend({ color, label, value }) {
  return (
    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
      <div style={{display:"flex", alignItems:"center", gap: 8, fontSize: 13, color: "var(--ink-2)"}}>
        <span style={{width: 10, height: 10, borderRadius: 3, background: color}}/> {label}
      </div>
      <div className="mono" style={{fontWeight: 700, color: "var(--teal-900)"}}>{value}</div>
    </div>
  );
}

function Indicator({ label, value, delta, up }) {
  return (
    <div style={{padding: "6px 0"}}>
      <div style={{fontSize: 12.5, color:"var(--ink-3)", fontWeight: 600}}>{label}</div>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline", marginTop: 2}}>
        <div style={{fontSize: 20, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.01em"}}>{value}</div>
        <div className={`kpi-delta ${up ? "up" : "down"}`} style={{fontSize: 12}}>
          {up ? "↑" : "↓"} {delta}
        </div>
      </div>
    </div>
  );
}

// 3. INFRACCIONES (Lista)
function AdminInfractions({ go, setActiveInf }) {
  const [filters, setFilters] = React.useState({
    localidad: "all", estado: "all", tipo: "all", q: "",
  });
  const [page, setPage] = React.useState(1);
  const pageSize = 10;
  const [toast, setToast] = React.useState(null);
  const [selected, setSelected] = React.useState({});
  
  function showToast(msg, kind){
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 2400);
  }

  const filtered = window.MOCK.infractions.filter(i => {
    if (filters.localidad !== "all" && i.localidad !== filters.localidad) return false;
    if (filters.estado !== "all" && i.estado !== filters.estado) return false;
    if (filters.tipo !== "all" && i.tipo.code !== filters.tipo) return false;
    if (filters.q) {
      const q = filters.q.toLowerCase();
      if (!(i.acta.toLowerCase().includes(q) || i.infractor.nombre.toLowerCase().includes(q) || i.infractor.dni.includes(q) || i.vehiculo.patente.toLowerCase().includes(q))) return false;
    }
    return true;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const pageItems = filtered.slice((page-1)*pageSize, page*pageSize);

  function toggleAll(){
    const allOn = pageItems.every(i => selected[i.id]);
    const ns = { ...selected };
    pageItems.forEach(i => { ns[i.id] = !allOn; });
    setSelected(ns);
  }
  const selectedCount = Object.values(selected).filter(Boolean).length;

  return (
    <div className="admin">
      <AdminSidebar go={go} current="admin-infractions"/>
      <div className="admin-main">
        <AdminHeader
          title="Gestión de infracciones"
          crumbs={["Inicio", "Infracciones"]}
          action={
            <>
              <button className="btn btn-ghost btn-sm" onClick={() => showToast("Exportación XLSX iniciada", "success")}><Icon name="download" size={14}/> Exportar</button>
              <button className="btn btn-primary btn-sm"><Icon name="plus" size={14}/> Cargar manual</button>
            </>
          }
        />
        <div className="admin-body fadein">

          {/* Filters */}
          <div className="card" style={{padding: 16, marginBottom: 16}}>
            <div style={{display:"grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr auto", gap: 10, alignItems:"end"}}>
              <div className="field">
                <label className="field-label">Buscar</label>
                <div className="input-icon-wrap">
                  <Icon name="search" size={15}/>
                  <input className="input" placeholder="Acta, DNI, patente, nombre..." value={filters.q} onChange={e=>{setFilters({...filters, q: e.target.value}); setPage(1);}}/>
                </div>
              </div>
              <div className="field">
                <label className="field-label">Localidad</label>
                <select className="select" value={filters.localidad} onChange={e=>{setFilters({...filters, localidad: e.target.value}); setPage(1);}}>
                  <option value="all">Todas</option>
                  {window.MOCK.localidades.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>
              <div className="field">
                <label className="field-label">Estado</label>
                <select className="select" value={filters.estado} onChange={e=>{setFilters({...filters, estado: e.target.value}); setPage(1);}}>
                  <option value="all">Todos</option>
                  <option value="pending">Pendiente</option>
                  <option value="paid">Pagada</option>
                  <option value="expired">Vencida</option>
                  <option value="review">En revisión</option>
                </select>
              </div>
              <div className="field">
                <label className="field-label">Tipo</label>
                <select className="select" value={filters.tipo} onChange={e=>{setFilters({...filters, tipo: e.target.value}); setPage(1);}}>
                  <option value="all">Todos</option>
                  {window.MOCK.tipos.map(t => <option key={t.code} value={t.code}>{t.label}</option>)}
                </select>
              </div>
              <div className="field">
                <label className="field-label">Período</label>
                <select className="select">
                  <option>Últimos 30 días</option>
                  <option>Últimos 90 días</option>
                  <option>Este año</option>
                  <option>Personalizado...</option>
                </select>
              </div>
              <button className="btn btn-ghost" style={{marginBottom: 0}} onClick={() => { setFilters({localidad:"all", estado:"all", tipo:"all", q:""}); setPage(1); }}>
                Limpiar
              </button>
            </div>
            <div style={{marginTop: 14, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
              <div style={{display:"flex", gap: 8, alignItems:"center"}}>
                {filters.localidad !== "all" && <Chip label={filters.localidad} onX={() => setFilters({...filters, localidad: "all"})}/>}
                {filters.estado !== "all" && <Chip label={filters.estado} onX={() => setFilters({...filters, estado: "all"})}/>}
                {filters.tipo !== "all" && <Chip label={window.MOCK.tipos.find(t=>t.code===filters.tipo)?.label} onX={() => setFilters({...filters, tipo: "all"})}/>}
                <span style={{fontSize: 13, color: "var(--ink-3)"}}>
                  {filtered.length} infracciones {filtered.length !== window.MOCK.infractions.length && <span>· filtrado de {window.MOCK.infractions.length}</span>}
                </span>
              </div>
              {selectedCount > 0 && (
                <div style={{display:"flex", gap: 8, alignItems:"center", background:"var(--teal-50)", padding: "6px 12px", borderRadius: 10}}>
                  <span style={{fontSize: 13, color:"var(--teal-900)", fontWeight: 600}}>{selectedCount} seleccionadas</span>
                  <button className="btn btn-xs btn-dark" onClick={() => showToast(`Recordatorios enviados a ${selectedCount} infractores`, "success")}>
                    <Icon name="send" size={12}/> Enviar recordatorio
                  </button>
                  <button className="btn btn-xs btn-ghost" onClick={() => setSelected({})}>
                    Limpiar
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Table */}
          <div className="card" style={{padding: 0, overflow:"hidden"}}>
            <table className="tbl">
              <thead>
                <tr>
                  <th style={{width: 40}}>
                    <input type="checkbox" checked={pageItems.length>0 && pageItems.every(i => selected[i.id])} onChange={toggleAll}/>
                  </th>
                  <th>Acta <Icon name="sort" size={11}/></th>
                  <th>Tipo</th>
                  <th>Localidad</th>
                  <th>Infractor</th>
                  <th>Patente</th>
                  <th>Fecha</th>
                  <th style={{textAlign:"right"}}>Monto</th>
                  <th>Estado</th>
                  <th style={{width: 80}}></th>
                </tr>
              </thead>
              <tbody>
                {pageItems.length === 0 && (
                  <tr><td colSpan="10" style={{textAlign:"center", padding: "40px 20px", color: "var(--ink-3)"}}>
                    <Icon name="search" size={30} color="var(--ink-4)"/>
                    <div style={{marginTop: 10, fontWeight: 600}}>Sin resultados</div>
                    <div style={{fontSize: 13, marginTop: 4}}>Probá ajustar los filtros para ver más infracciones.</div>
                  </td></tr>
                )}
                {pageItems.map(inf => (
                  <tr key={inf.id} style={{cursor:"pointer"}} onClick={() => { setActiveInf(inf); go("admin-infraction-detail"); }}>
                    <td onClick={e => e.stopPropagation()}>
                      <input type="checkbox" checked={!!selected[inf.id]} onChange={e => setSelected({...selected, [inf.id]: e.target.checked})}/>
                    </td>
                    <td className="mono" style={{fontWeight: 700, color:"var(--teal-900)"}}>{inf.acta}</td>
                    <td>
                      <div style={{display:"flex", alignItems:"center", gap: 8}}>
                        <TipoIcon code={inf.tipo.code} size={16}/> {inf.tipo.label}
                      </div>
                    </td>
                    <td>{inf.localidad}</td>
                    <td>
                      <div>{inf.infractor.nombre}</div>
                      <div className="mono" style={{fontSize: 11.5, color:"var(--ink-3)"}}>DNI {inf.infractor.dni}</div>
                    </td>
                    <td className="mono">{inf.vehiculo.patente}</td>
                    <td className="mono" style={{color: "var(--ink-3)"}}>{window.MOCK.fmtDate(inf.fecha)}</td>
                    <td style={{textAlign:"right"}}><Money amount={inf.montoFinal}/></td>
                    <td><StatusBadge estado={inf.estado} size="sm"/></td>
                    <td onClick={e => e.stopPropagation()}>
                      <div style={{display:"flex", gap: 4}}>
                        <button className="btn btn-ghost btn-icon-only" title="Ver detalle" onClick={() => { setActiveInf(inf); go("admin-infraction-detail"); }}>
                          <Icon name="eye" size={14}/>
                        </button>
                        <button className="btn btn-ghost btn-icon-only" title="Editar" onClick={()=>showToast("Función disponible en el detalle", "success")}>
                          <Icon name="edit" size={14}/>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {/* Pagination */}
            {filtered.length > pageSize && (
              <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding: "14px 18px", borderTop: "1px solid var(--line)", background:"var(--cream-2)"}}>
                <div style={{fontSize: 13, color: "var(--ink-3)"}}>
                  Mostrando {(page-1)*pageSize + 1}–{Math.min(page*pageSize, filtered.length)} de {filtered.length}
                </div>
                <div style={{display:"flex", gap: 6}}>
                  <button className="btn btn-ghost btn-sm" disabled={page<=1} onClick={() => setPage(page-1)}><Icon name="chevronLeft" size={13}/></button>
                  {Array.from({length: totalPages}, (_, i) => i+1).slice(0, 5).map(p => (
                    <button key={p} className={"btn btn-sm " + (p===page ? "btn-dark" : "btn-ghost")} onClick={() => setPage(p)} style={{minWidth: 32, justifyContent: "center"}}>{p}</button>
                  ))}
                  <button className="btn btn-ghost btn-sm" disabled={page>=totalPages} onClick={() => setPage(page+1)}><Icon name="chevronRight" size={13}/></button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      {toast && <Toast open kind={toast.kind}>{toast.msg}</Toast>}
    </div>
  );
}

function Chip({ label, onX }) {
  return (
    <span style={{display:"inline-flex", alignItems:"center", gap: 6, padding: "4px 6px 4px 10px", background:"var(--teal-50)", color:"var(--teal-900)", borderRadius:"var(--r-pill)", fontSize: 12, fontWeight: 600}}>
      {label}
      <button onClick={onX} style={{background:"transparent", border:0, color:"var(--teal-700)", padding: 2, cursor:"pointer", display:"inline-flex"}}>
        <Icon name="x" size={12}/>
      </button>
    </span>
  );
}

// 4. ADMIN INFRACTION DETAIL
function AdminInfractionDetail({ go, inf }) {
  const [toast, setToast] = React.useState(null);
  const [estado, setEstado] = React.useState(inf?.estado || "pending");
  const [showEdit, setShowEdit] = React.useState(false);
  if (!inf) return null;
  function showToast(msg, kind){
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 2400);
  }

  const history = [
    { d: window.MOCK.fmtDateTime(inf.fecha), e: "Acta generada automáticamente por cámara fija", who: inf.autoridad },
    { d: window.MOCK.fmtDate(new Date(inf.fecha.getTime()+86400000)), e: "Notificación enviada al correo del infractor", who: "Sistema" },
    { d: window.MOCK.fmtDate(new Date(inf.fecha.getTime()+86400000*3)), e: "Recordatorio enviado por SMS", who: "Sistema" },
    estado === "paid" ? { d: window.MOCK.fmtDate(new Date(inf.fecha.getTime()+86400000*5)), e: "Pago acreditado", who: "Mercado Pago" } : null,
  ].filter(Boolean);

  return (
    <div className="admin">
      <AdminSidebar go={go} current="admin-infractions"/>
      <div className="admin-main">
        <AdminHeader
          title={`Acta ${inf.acta}`}
          crumbs={["Inicio", "Infracciones", inf.acta]}
          action={<>
            <button className="btn btn-ghost btn-sm" onClick={() => showToast("Acta descargada", "success")}><Icon name="download" size={14}/> Acta PDF</button>
            <button className="btn btn-dark btn-sm" onClick={() => showToast("Recordatorio enviado a " + inf.infractor.nombre, "success")}><Icon name="send" size={14}/> Enviar recordatorio</button>
          </>}
        />
        <div className="admin-body fadein">
          <button className="btn btn-ghost btn-sm" style={{marginBottom: 14, paddingLeft: 0}} onClick={() => go("admin-infractions")}>
            <Icon name="chevronLeft" size={14}/> Volver a infracciones
          </button>

          {/* Top status banner */}
          <div className="card" style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding: 18, marginBottom: 16}}>
            <div style={{display:"flex", alignItems:"center", gap: 16}}>
              <div style={{width: 56, height: 56, borderRadius: 14, background: "var(--teal-50)", display:"flex", alignItems:"center", justifyContent:"center"}}>
                <TipoIcon code={inf.tipo.code} size={26}/>
              </div>
              <div>
                <div style={{display:"flex", alignItems:"center", gap: 10, marginBottom: 4}}>
                  <span className="mono" style={{color:"var(--ink-3)", fontSize: 12, fontWeight: 600}}>{inf.id}</span>
                  <StatusBadge estado={estado}/>
                </div>
                <div style={{fontSize: 22, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.01em"}}>{inf.tipo.label}</div>
                <div style={{fontSize: 13, color:"var(--ink-3)"}}>{inf.localidad} · {window.MOCK.fmtDateTime(inf.fecha)} · {inf.direccion}</div>
              </div>
            </div>
            <div style={{display: "flex", gap: 10}}>
              <select className="select" style={{padding: "8px 10px", fontSize: 13, width: "auto"}} value={estado} onChange={e => {setEstado(e.target.value); showToast(`Estado actualizado a "${e.target.options[e.target.selectedIndex].text}"`, "success");}}>
                <option value="pending">Pendiente</option>
                <option value="paid">Pagada</option>
                <option value="expired">Vencida</option>
                <option value="review">En revisión</option>
              </select>
              <button className="btn btn-ghost btn-icon-only" onClick={()=>setShowEdit(true)}><Icon name="edit" size={16}/></button>
            </div>
          </div>

          <div style={{display:"grid", gridTemplateColumns: "1.5fr 1fr", gap: 16}}>
            <div style={{display:"flex", flexDirection:"column", gap: 16}}>
              {/* Tabs simulated */}
              <Card title="Datos del acta">
                <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap: "12px 30px"}}>
                  <Field k="Número de acta" v={<span className="mono">{inf.acta}</span>}/>
                  <Field k="Expediente" v={<span className="mono">{inf.id}</span>}/>
                  <Field k="Tipificación" v={`${inf.tipo.code} — ${inf.tipo.label}`}/>
                  <Field k="Autoridad actuante" v={inf.autoridad}/>
                  <Field k="Localidad" v={inf.localidad}/>
                  <Field k="Dirección" v={inf.direccion}/>
                  <Field k="Georreferencia" v={<span className="mono">{inf.lat.toFixed(5)}, {inf.lng.toFixed(5)}</span>}/>
                  <Field k="Fecha y hora" v={window.MOCK.fmtDateTime(inf.fecha)}/>
                  <Field k="Vence (voluntario)" v={window.MOCK.fmtDate(inf.vencimientoVoluntario)}/>
                  <Field k="Vence (final)" v={window.MOCK.fmtDate(inf.vencimientoFinal)}/>
                </div>
              </Card>

              <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap: 16}}>
                <Card title="Evidencia fotográfica">
                  <PhotoEvidence height={180} label={`Cámara · ${inf.direccion}`} time={window.MOCK.fmtDateTime(inf.fecha)} patente={inf.vehiculo.patente}/>
                  <button className="btn btn-ghost btn-sm" style={{marginTop: 10, width: "100%", justifyContent:"center"}} onClick={() => showToast("Evidencia abierta en alta resolución", "success")}>
                    <Icon name="eye" size={13}/> Ver en alta resolución
                  </button>
                </Card>
                <Card title="Georreferencia">
                  <SimMap height={180} address={inf.direccion} lat={inf.lat} lng={inf.lng}/>
                </Card>
              </div>

              <Card title="Historial de movimientos">
                <div style={{display:"flex", flexDirection:"column", gap: 0}}>
                  {history.map((h, i) => (
                    <div key={i} style={{display:"flex", gap: 14, padding: "10px 0", borderBottom: i<history.length-1 ? "1px solid var(--line-soft)" : 0}}>
                      <div style={{width: 8, height: 8, borderRadius: "50%", background: i===0 ? "var(--teal-700)" : "var(--line-2)", marginTop: 7, flexShrink: 0}}/>
                      <div style={{flex: 1}}>
                        <div style={{fontWeight: 600, color: "var(--teal-900)", fontSize: 14}}>{h.e}</div>
                        <div style={{fontSize: 12, color: "var(--ink-3)", marginTop: 2}}>{h.who} · {h.d}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            <div style={{display:"flex", flexDirection:"column", gap: 16}}>
              <Card title="Resumen económico">
                <div style={{display:"flex", flexDirection:"column", gap: 8, fontSize: 14}}>
                  <Row k="Monto original" v={<Money amount={inf.montoBase}/>}/>
                  {inf.descuentoActivo && <Row k={`Descuento (-${inf.descuentoPct}%)`} v={<span style={{color:"var(--green)"}}>− <Money amount={inf.montoBase - inf.montoFinal}/></span>}/>}
                  <div className="divider" style={{margin:"4px 0"}}/>
                  <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
                    <span style={{fontWeight:700}}>Monto final</span>
                    <span style={{fontSize: 22, fontWeight: 800, color:"var(--teal-900)"}}><Money amount={inf.montoFinal}/></span>
                  </div>
                </div>
                {estado === "pending" && (
                  <button className="btn btn-success" style={{marginTop: 14, width: "100%", justifyContent:"center"}}
                    onClick={() => { setEstado("paid"); showToast("Acta marcada como pagada manualmente", "success");}}>
                    <Icon name="check" size={14}/> Marcar como pagada
                  </button>
                )}
              </Card>

              <Card title="Datos del infractor">
                <dl className="dl">
                  <dt>Nombre</dt><dd>{inf.infractor.nombre}</dd>
                  <dt>DNI</dt><dd className="mono">{inf.infractor.dni}</dd>
                  <dt>Email</dt><dd style={{fontWeight: 500, color:"var(--ink-2)"}}>{inf.infractor.nombre.toLowerCase().replace(/ /g,".")}@gmail.com</dd>
                </dl>
              </Card>

              <Card title="Vehículo">
                <dl className="dl">
                  <dt>Patente</dt><dd className="mono">{inf.vehiculo.patente}</dd>
                  <dt>Marca</dt><dd>{inf.vehiculo.marca}</dd>
                  <dt>Color</dt><dd>{inf.vehiculo.color}</dd>
                </dl>
              </Card>

              <Card title="Notificaciones">
                <div style={{display:"flex", flexDirection:"column", gap: 8, fontSize: 13.5}}>
                  <NotifRow icon="mail" label="Email inicial" status="Enviado" date={window.MOCK.fmtDate(new Date(inf.fecha.getTime()+86400000))}/>
                  <NotifRow icon="bell" label="SMS recordatorio" status="Entregado" date={window.MOCK.fmtDate(new Date(inf.fecha.getTime()+86400000*3))}/>
                  <NotifRow icon="mail" label="Email 2do aviso" status="Pendiente" date="—" dim/>
                </div>
                <button className="btn btn-ghost btn-sm" style={{marginTop: 10, width:"100%", justifyContent:"center"}} onClick={() => showToast("Notificación reenviada", "success")}>
                  <Icon name="send" size={13}/> Reenviar notificación
                </button>
              </Card>

              <Card title="Firma digital" action={<span className="badge badge-paid"><span className="dot"></span> Verificada</span>}>
                <div style={{fontSize: 12.5, color: "var(--ink-3)"}}>
                  Hash SHA-256:<br/>
                  <span className="mono" style={{color:"var(--teal-900)", wordBreak:"break-all"}}>9f3a1c8e72b5...d4f0b87e21</span>
                </div>
                <button className="btn btn-ghost btn-sm" style={{marginTop: 10}}><Icon name="signature" size={13}/> Ver certificado</button>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Modal open={showEdit} onClose={()=>setShowEdit(false)} title="Editar acta"
        footer={<>
          <button className="btn btn-ghost" onClick={()=>setShowEdit(false)}>Cancelar</button>
          <button className="btn btn-dark" onClick={()=>{setShowEdit(false); showToast("Cambios guardados", "success");}}>Guardar cambios</button>
        </>}
      >
        <div className="field" style={{marginBottom: 12}}>
          <label className="field-label">Tipificación</label>
          <select className="select" defaultValue={inf.tipo.code}>
            {window.MOCK.tipos.map(t => <option key={t.code} value={t.code}>{t.label}</option>)}
          </select>
        </div>
        <div className="field" style={{marginBottom: 12}}>
          <label className="field-label">Monto base</label>
          <input className="input" defaultValue={inf.montoBase}/>
        </div>
        <div className="field">
          <label className="field-label">Observaciones internas</label>
          <textarea className="input" rows="3" placeholder="Notas para el equipo administrativo..." style={{resize:"vertical"}}/>
        </div>
      </Modal>

      {toast && <Toast open kind={toast.kind}>{toast.msg}</Toast>}
    </div>
  );
}

function Field({ k, v }) {
  return (
    <div>
      <div style={{fontSize: 12, color: "var(--ink-3)", fontWeight: 600, letterSpacing: ".02em"}}>{k}</div>
      <div style={{fontWeight: 600, color: "var(--teal-900)", marginTop: 2, fontSize: 14.5}}>{v}</div>
    </div>
  );
}

function NotifRow({ icon, label, status, date, dim }) {
  return (
    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding: "6px 0", opacity: dim ? .65 : 1}}>
      <div style={{display:"flex", alignItems:"center", gap: 10}}>
        <Icon name={icon} size={14} color="var(--ink-3)"/>
        <span style={{color:"var(--ink-2)"}}>{label}</span>
      </div>
      <div style={{display:"flex", alignItems:"center", gap: 8}}>
        <span className="mono" style={{fontSize: 11.5, color:"var(--ink-3)"}}>{date}</span>
        <span className={"badge " + (status==="Enviado" || status==="Entregado" ? "badge-paid" : "badge-neutral")} style={{fontSize: 11, padding:"3px 8px"}}>
          <span className="dot"/>{status}
        </span>
      </div>
    </div>
  );
}

// 5. PAGOS
function AdminPayments({ go }) {
  const [toast, setToast] = React.useState(null);
  function showToast(msg, kind){ setToast({msg, kind}); setTimeout(()=>setToast(null), 2400);}
  const totalRecaudado = window.MOCK.pagos.reduce((s,p)=>s+p.monto, 0);
  const totalComision = window.MOCK.pagos.reduce((s,p)=>s+p.comision, 0);
  const conciliados = window.MOCK.pagos.filter(p=>p.estado==="conciliado").length;
  const pendientes = window.MOCK.pagos.filter(p=>p.estado==="pendiente_conciliacion").length;

  return (
    <div className="admin">
      <AdminSidebar go={go} current="admin-payments"/>
      <div className="admin-main">
        <AdminHeader
          title="Módulo de pagos"
          crumbs={["Inicio", "Pagos"]}
          action={<>
            <button className="btn btn-ghost btn-sm" onClick={()=>showToast("Reporte XLSX generado","success")}><Icon name="download" size={14}/> Exportar reporte</button>
            <button className="btn btn-dark btn-sm" onClick={()=>showToast("Conciliación ejecutada","success")}><Icon name="refresh" size={14}/> Conciliar ahora</button>
          </>}
        />
        <div className="admin-body fadein">
          <div className="kpi-grid" style={{gridTemplateColumns:"repeat(4, 1fr)"}}>
            <KPI label="Recaudación total" value={window.MOCK.fmtMoney(totalRecaudado)} delta="+11,2%" up icon="money" tint="green"/>
            <KPI label="Pagos del mes" value={window.MOCK.pagos.length} delta="+ 8" up icon="receipt" tint="teal"/>
            <KPI label="Conciliados" value={conciliados} delta="+ 6" up icon="check" tint="teal"/>
            <KPI label="Pendientes de conciliar" value={pendientes} delta="—" up icon="clock" tint="amber"/>
          </div>

          <div style={{marginTop: 16, display:"grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16}}>
            <Card title="Resumen económico">
              <div style={{display:"flex", flexDirection:"column", gap: 10, fontSize: 14}}>
                <Row k="Total recaudado" v={<Money amount={totalRecaudado}/>}/>
                <Row k="Comisiones Mercado Pago (3,9%)" v={<span style={{color:"var(--red)"}}>− <Money amount={totalComision}/></span>}/>
                <div className="divider" style={{margin:"4px 0"}}/>
                <Row k={<b>Neto a transferir</b>} v={<b><Money amount={totalRecaudado - totalComision}/></b>} big/>
              </div>
            </Card>
            <Card title="Medio de pago">
              <div style={{display:"flex", flexDirection:"column", gap:10}}>
                <PieRow color="#009ee3" label="Mercado Pago" value="100%" abs={window.MOCK.pagos.length}/>
                <PieRow color="var(--line-2)" label="Rapipago" value="0%" abs={0}/>
                <PieRow color="var(--line-2)" label="Transferencia directa" value="0%" abs={0}/>
                <div style={{marginTop: 8, fontSize: 12.5, color: "var(--ink-3)"}}>
                  Próximamente: integración con BBVA y transferencia inmediata.
                </div>
              </div>
            </Card>
            <Card title="Próxima transferencia" action={<span className="badge badge-pending"><span className="dot"></span> Pendiente</span>}>
              <div style={{fontSize: 32, fontWeight: 800, color:"var(--teal-900)", letterSpacing:"-.015em"}}><Money amount={Math.round((totalRecaudado-totalComision)*0.4)}/></div>
              <div style={{fontSize: 13, color: "var(--ink-3)", marginBottom: 14}}>Cuenta Mun. Villa del Rosario · Bco. Nación</div>
              <div className="card-cream" style={{padding: 12, fontSize: 12.5, color:"var(--ink-2)"}}>
                <Icon name="calendar" size={13} color="var(--teal-700)"/> Acreditación estimada: <b>25/05/2026</b>
              </div>
            </Card>
          </div>

          <Card title="Listado de pagos" style={{marginTop: 16, padding: 0}}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>N° operación</th>
                  <th>Acta</th>
                  <th>Infractor</th>
                  <th>Fecha</th>
                  <th>Medio</th>
                  <th style={{textAlign:"right"}}>Monto</th>
                  <th style={{textAlign:"right"}}>Comisión</th>
                  <th>Estado</th>
                  <th style={{width: 60}}></th>
                </tr>
              </thead>
              <tbody>
                {window.MOCK.pagos.slice(0, 12).map(p => (
                  <tr key={p.id}>
                    <td className="mono" style={{fontWeight: 700, color:"var(--teal-900)"}}>{p.id}</td>
                    <td className="mono" style={{color:"var(--ink-3)"}}>{p.infraccion}</td>
                    <td>{p.infractor}</td>
                    <td className="mono" style={{color:"var(--ink-3)"}}>{window.MOCK.fmtDate(p.fecha)}</td>
                    <td>
                      <div style={{display:"flex", alignItems:"center", gap: 8}}>
                        <span style={{width: 28, height: 18, background:"#009ee3", borderRadius: 3, color:"#fff", display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize: 9, fontWeight: 800}}>MP</span>
                        {p.medio}
                      </div>
                    </td>
                    <td style={{textAlign:"right"}}><Money amount={p.monto}/></td>
                    <td style={{textAlign:"right", color:"var(--ink-3)"}}><Money amount={p.comision} dim/></td>
                    <td>
                      {p.estado === "conciliado"
                        ? <span className="badge badge-paid"><span className="dot"></span>Conciliado</span>
                        : <span className="badge badge-pending"><span className="dot"></span>Pendiente</span>}
                    </td>
                    <td><button className="btn btn-ghost btn-icon-only" onClick={()=>showToast("Comprobante descargado","success")}><Icon name="download" size={14}/></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </div>
      {toast && <Toast open kind={toast.kind}>{toast.msg}</Toast>}
    </div>
  );
}

function PieRow({ color, label, value, abs }) {
  return (
    <div>
      <div style={{display:"flex", justifyContent:"space-between", fontSize: 13, marginBottom: 4}}>
        <span style={{display:"flex", alignItems:"center", gap: 8, color:"var(--ink-2)"}}>
          <span style={{width: 10, height: 10, borderRadius: 3, background: color}}/> {label}
        </span>
        <span style={{fontWeight: 700, color:"var(--teal-900)"}}>{value} <span style={{color:"var(--ink-3)", fontWeight: 500, fontSize: 12}}>({abs})</span></span>
      </div>
      <div style={{height: 6, background:"var(--cream-2)", borderRadius: 3, overflow:"hidden"}}>
        <div style={{height:"100%", width: value, background: color}}/>
      </div>
    </div>
  );
}

// 6. REPORTES
function AdminReports({ go }) {
  const [toast, setToast] = React.useState(null);
  function showToast(msg){setToast({msg, kind:"success"}); setTimeout(()=>setToast(null), 2400);}
  
  return (
    <div className="admin">
      <AdminSidebar go={go} current="admin-reports"/>
      <div className="admin-main">
        <AdminHeader title="Reportes e indicadores" crumbs={["Inicio", "Reportes"]}/>
        <div className="admin-body fadein">
          <Card title="Generar reporte personalizado">
            <div style={{display:"grid", gridTemplateColumns:"repeat(4, 1fr) auto", gap: 12, alignItems:"end"}}>
              <div className="field">
                <label className="field-label">Tipo de reporte</label>
                <select className="select">
                  <option>Recaudación por localidad</option>
                  <option>Recaudación por rango de fechas</option>
                  <option>Estado de deuda</option>
                  <option>Tipos de infracción más comunes</option>
                  <option>Cumplimiento de pago voluntario</option>
                </select>
              </div>
              <div className="field">
                <label className="field-label">Desde</label>
                <input className="input" type="date" defaultValue="2026-01-01"/>
              </div>
              <div className="field">
                <label className="field-label">Hasta</label>
                <input className="input" type="date" defaultValue="2026-05-22"/>
              </div>
              <div className="field">
                <label className="field-label">Localidad</label>
                <select className="select">
                  <option>Todas</option>
                  {window.MOCK.localidades.map(l => <option key={l}>{l}</option>)}
                </select>
              </div>
              <button className="btn btn-dark">Generar</button>
            </div>
          </Card>

          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap: 16, marginTop: 16}}>
            <Card title="Recaudación por localidad" action={
              <div style={{display:"flex", gap: 6}}>
                <button className="btn btn-ghost btn-xs" onClick={()=>showToast("PDF descargado")}><Icon name="download" size={12}/> PDF</button>
                <button className="btn btn-ghost btn-xs" onClick={()=>showToast("Excel descargado")}><Icon name="download" size={12}/> Excel</button>
              </div>
            }>
              <BarChart data={[
                { label: "V. Rosario", value: 980000 },
                { label: "Río Primero", value: 420000 },
                { label: "S. Temple", value: 202000 },
              ]} accentIdx={0} valueFmt={(v) => "$" + (v/1000).toFixed(0) + "k"}/>
            </Card>

            <Card title="Cumplimiento pago voluntario" action={
              <div style={{fontSize: 13, color:"var(--ink-3)"}}><b style={{color:"var(--teal-900)"}}>64%</b> promedio</div>
            }>
              <div style={{display:"flex", flexDirection:"column", gap: 12, marginTop: 6}}>
                {[
                  { l: "Villa del Rosario", p: 72 },
                  { l: "Río Primero", p: 58 },
                  { l: "Santiago Temple", p: 49 },
                ].map((r,i) => (
                  <div key={i}>
                    <div style={{display:"flex", justifyContent:"space-between", fontSize: 13, marginBottom: 6}}>
                      <span style={{color:"var(--teal-900)", fontWeight: 600}}>{r.l}</span>
                      <span className="mono" style={{fontWeight: 700, color: r.p>=60?"var(--green)":r.p>=50?"var(--amber)":"var(--red)"}}>{r.p}%</span>
                    </div>
                    <div style={{height: 12, background:"var(--cream-2)", borderRadius: 6, overflow:"hidden", position:"relative"}}>
                      <div style={{height:"100%", width: r.p+"%", background: r.p>=60?"var(--green)":r.p>=50?"var(--amber)":"var(--red)", borderRadius: 6}}/>
                      <div style={{position:"absolute", top: 0, bottom: 0, left: "60%", width: 1, background:"rgba(0,0,0,.18)", borderLeft:"1px dashed rgba(255,255,255,.4)"}}/>
                    </div>
                  </div>
                ))}
                <div style={{fontSize: 12, color:"var(--ink-3)", marginTop: 4}}>Meta institucional: <b>60%</b></div>
              </div>
            </Card>

            <Card title="Estado de deuda">
              <div style={{display:"flex", alignItems:"center", justifyContent:"center"}}>
                <Donut size={170} thickness={28} segments={[
                  { value: window.MOCK.kpi.paid, color: "var(--green)" },
                  { value: window.MOCK.kpi.pend, color: "var(--amber)" },
                  { value: window.MOCK.kpi.exp, color: "var(--red)" },
                  { value: window.MOCK.kpi.rev, color: "var(--blue)" },
                ]}/>
              </div>
              <div style={{display:"grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 16}}>
                <DonutLegend color="var(--green)" label="Pagadas" value={window.MOCK.kpi.paid}/>
                <DonutLegend color="var(--amber)" label="Pendientes" value={window.MOCK.kpi.pend}/>
                <DonutLegend color="var(--red)" label="Vencidas" value={window.MOCK.kpi.exp}/>
                <DonutLegend color="var(--blue)" label="En revisión" value={window.MOCK.kpi.rev}/>
              </div>
            </Card>

            <Card title="Evolución mensual de actas">
              <BarChart data={window.MOCK.mensual.map(m => ({ label: m.mes, value: m.n }))} accentIdx={5}/>
            </Card>
          </div>

          <Card title="Reportes guardados" style={{marginTop: 16}}>
            <table className="tbl">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Tipo</th>
                  <th>Período</th>
                  <th>Generado</th>
                  <th>Generado por</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Cierre Abril 2026", "Recaudación mensual", "01/04 – 30/04", "02/05/2026", "R. Méndez"],
                  ["Top tipos T1 2026", "Tipos de infracción", "01/01 – 31/03", "08/04/2026", "L. Pérez"],
                  ["Deuda V. Rosario", "Estado de deuda", "Acumulado", "12/05/2026", "R. Méndez"],
                ].map((r, i) => (
                  <tr key={i}>
                    <td style={{fontWeight: 600, color:"var(--teal-900)"}}>{r[0]}</td>
                    <td>{r[1]}</td>
                    <td className="mono" style={{color:"var(--ink-3)"}}>{r[2]}</td>
                    <td className="mono" style={{color:"var(--ink-3)"}}>{r[3]}</td>
                    <td>{r[4]}</td>
                    <td style={{textAlign:"right"}}>
                      <button className="btn btn-ghost btn-xs"><Icon name="download" size={12}/> PDF</button>
                      <button className="btn btn-ghost btn-xs"><Icon name="download" size={12}/> XLSX</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </div>
      {toast && <Toast open kind="success">{toast.msg}</Toast>}
    </div>
  );
}

// 7. SETTINGS
function AdminSettings({ go }) {
  const [tab, setTab] = React.useState("descuentos");
  const [toast, setToast] = React.useState(null);
  function showToast(msg){setToast(msg); setTimeout(()=>setToast(null), 2200);}

  const tabs = [
    { id: "descuentos", label: "Descuentos", icon: "money" },
    { id: "vencimientos", label: "Vencimientos", icon: "clock" },
    { id: "tipos", label: "Tipos de infracción", icon: "list" },
    { id: "entidad", label: "Datos institucionales", icon: "shield" },
  ];

  return (
    <div className="admin">
      <AdminSidebar go={go} current="admin-settings"/>
      <div className="admin-main">
        <AdminHeader title="Configuración del sistema" crumbs={["Inicio", "Configuración"]}/>
        <div className="admin-body fadein">
          <div style={{display:"grid", gridTemplateColumns: "220px 1fr", gap: 22}}>
            <div className="card" style={{padding: 8, height: "fit-content"}}>
              {tabs.map(t => (
                <div key={t.id} onClick={() => setTab(t.id)}
                  style={{display:"flex", alignItems:"center", gap: 10, padding: "10px 12px", borderRadius: 8, cursor: "pointer",
                    background: tab===t.id ? "var(--teal-50)" : "transparent",
                    color: tab===t.id ? "var(--teal-900)" : "var(--ink-2)",
                    fontWeight: tab===t.id ? 700 : 500, fontSize: 14
                  }}>
                  <Icon name={t.icon} size={16}/> {t.label}
                </div>
              ))}
            </div>

            <div style={{display:"flex", flexDirection:"column", gap: 16}}>
              {tab === "descuentos" && <>
                <Card title="Descuento por pago voluntario" action={<button className="btn btn-dark btn-sm" onClick={()=>showToast("Configuración guardada")}>Guardar cambios</button>}>
                  <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap: 16}}>
                    <div className="field">
                      <label className="field-label">Porcentaje de descuento</label>
                      <div style={{display:"flex", gap: 6, alignItems:"center"}}>
                        <input className="input" type="number" defaultValue="30" style={{width: 100}}/>
                        <span style={{color:"var(--ink-3)", fontWeight: 600}}>%</span>
                      </div>
                    </div>
                    <div className="field">
                      <label className="field-label">Días para acceder al descuento</label>
                      <div style={{display:"flex", gap: 6, alignItems:"center"}}>
                        <input className="input" type="number" defaultValue="15" style={{width: 100}}/>
                        <span style={{color:"var(--ink-3)", fontWeight: 600}}>días corridos</span>
                      </div>
                    </div>
                  </div>
                  <div style={{marginTop: 16, padding: 14, background:"var(--cream-2)", borderRadius: 10, display:"flex", gap: 12}}>
                    <Icon name="info" size={18} color="var(--teal-700)"/>
                    <div style={{fontSize: 13, color:"var(--ink-2)", lineHeight: 1.5}}>
                      Cualquier cambio aplicará únicamente a las nuevas actas. Las infracciones ya emitidas mantendrán las condiciones originales.
                    </div>
                  </div>
                </Card>
                <Card title="Reglas avanzadas">
                  <SwitchRow label="Permitir pago en cuotas (sin descuento)" desc="Habilita planes de hasta 6 cuotas mediante Mercado Pago" on/>
                  <div className="divider"/>
                  <SwitchRow label="Descuento extra por reincidencia 0" desc="5% adicional a infractores sin antecedentes en los últimos 24 meses" on={false}/>
                  <div className="divider"/>
                  <SwitchRow label="Recordatorio automático antes de vencer" desc="Email + SMS 48 hs antes del vencimiento voluntario" on/>
                </Card>
              </>}

              {tab === "vencimientos" && <>
                <Card title="Plazos de vencimiento">
                  <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap: 16}}>
                    <div className="field"><label className="field-label">Vencimiento voluntario (días)</label><input className="input" type="number" defaultValue="15"/></div>
                    <div className="field"><label className="field-label">Vencimiento final (días)</label><input className="input" type="number" defaultValue="60"/></div>
                    <div className="field"><label className="field-label">Tasa de interés diario tras vencimiento</label><input className="input" defaultValue="0.15%"/></div>
                    <div className="field"><label className="field-label">Acción al vencer plazo final</label>
                      <select className="select"><option>Pasar a apremio judicial</option><option>Notificar y mantener</option></select>
                    </div>
                  </div>
                </Card>
                <Card title="Cronograma de notificaciones">
                  <table className="tbl">
                    <thead><tr><th>Evento</th><th>Días desde acta</th><th>Canal</th><th>Estado</th><th></th></tr></thead>
                    <tbody>
                      <tr><td>Notificación inicial</td><td className="mono">+1</td><td>Email</td><td><span className="badge badge-paid"><span className="dot"></span>Activo</span></td><td><button className="btn btn-ghost btn-xs"><Icon name="edit" size={12}/></button></td></tr>
                      <tr><td>Recordatorio 1</td><td className="mono">+7</td><td>SMS</td><td><span className="badge badge-paid"><span className="dot"></span>Activo</span></td><td><button className="btn btn-ghost btn-xs"><Icon name="edit" size={12}/></button></td></tr>
                      <tr><td>Recordatorio 2</td><td className="mono">+14</td><td>Email + SMS</td><td><span className="badge badge-paid"><span className="dot"></span>Activo</span></td><td><button className="btn btn-ghost btn-xs"><Icon name="edit" size={12}/></button></td></tr>
                      <tr><td>Aviso de vencimiento</td><td className="mono">+59</td><td>Carta certificada</td><td><span className="badge badge-pending"><span className="dot"></span>Pausado</span></td><td><button className="btn btn-ghost btn-xs"><Icon name="edit" size={12}/></button></td></tr>
                    </tbody>
                  </table>
                </Card>
              </>}

              {tab === "tipos" && <>
                <Card title="Tipos de infracción configurados" action={<button className="btn btn-dark btn-sm"><Icon name="plus" size={13}/> Nuevo tipo</button>}>
                  <table className="tbl">
                    <thead><tr><th>Código</th><th>Descripción</th><th>Monto base</th><th>Foto requerida</th><th>Estado</th><th></th></tr></thead>
                    <tbody>
                      {window.MOCK.tipos.map((t,i) => (
                        <tr key={t.code}>
                          <td className="mono" style={{fontWeight: 700, color:"var(--teal-900)"}}>{t.code}</td>
                          <td>{t.label}</td>
                          <td><Money amount={[48000, 25000, 65000, 32000, 18000, 12000, 32000, 18000][i]}/></td>
                          <td>{i<5 ? <span className="badge badge-paid"><span className="dot"></span>Sí</span> : <span className="badge badge-neutral"><span className="dot"></span>No</span>}</td>
                          <td><span className="badge badge-paid"><span className="dot"></span>Activo</span></td>
                          <td><button className="btn btn-ghost btn-icon-only"><Icon name="edit" size={13}/></button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Card>
              </>}

              {tab === "entidad" && <>
                <Card title="Datos institucionales">
                  <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap: 14}}>
                    <div className="field"><label className="field-label">Razón social</label><input className="input" defaultValue="Municipalidad de Villa del Rosario"/></div>
                    <div className="field"><label className="field-label">CUIT</label><input className="input mono" defaultValue="30-99902837-4"/></div>
                    <div className="field"><label className="field-label">Domicilio fiscal</label><input className="input" defaultValue="Av. San Martín 1240, Villa del Rosario, Córdoba"/></div>
                    <div className="field"><label className="field-label">Email institucional</label><input className="input" defaultValue="infracciones@villadelrosario.gob.ar"/></div>
                    <div className="field"><label className="field-label">Cuenta bancaria</label><input className="input mono" defaultValue="BNA 0110 4321 0098 0099 1234"/></div>
                    <div className="field"><label className="field-label">CBU</label><input className="input mono" defaultValue="0110432100098000991234"/></div>
                  </div>
                </Card>
                <Card title="Identidad visual del portal">
                  <div style={{display:"flex", gap: 14, alignItems:"center"}}>
                    <div style={{width: 80, height: 80, borderRadius: 14, background:"var(--cream-2)", display:"flex", alignItems:"center", justifyContent:"center"}}>
                      <EricLogo size={42} variant="mark"/>
                    </div>
                    <div>
                      <div style={{fontWeight: 700, color:"var(--teal-900)"}}>Logotipo institucional</div>
                      <div style={{fontSize: 13, color:"var(--ink-3)", marginBottom: 8}}>PNG o SVG · máx. 1 MB</div>
                      <button className="btn btn-ghost btn-sm"><Icon name="upload" size={13}/> Subir nuevo logo</button>
                    </div>
                  </div>
                </Card>
              </>}
            </div>
          </div>
        </div>
      </div>
      {toast && <Toast open kind="success">{toast}</Toast>}
    </div>
  );
}

function SwitchRow({ label, desc, on }) {
  const [v, setV] = React.useState(on);
  return (
    <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", padding: "8px 0", gap: 20}}>
      <div>
        <div style={{fontWeight: 600, color:"var(--teal-900)", fontSize: 14.5}}>{label}</div>
        <div style={{fontSize: 13, color:"var(--ink-3)"}}>{desc}</div>
      </div>
      <button onClick={()=>setV(!v)} style={{
        width: 42, height: 24, borderRadius: 12, border: 0,
        background: v ? "var(--teal-700)" : "var(--line-2)",
        position:"relative", flexShrink: 0, cursor:"pointer", transition: "background .15s",
      }}>
        <span style={{
          position:"absolute", top: 2, left: v ? 20 : 2, width: 20, height: 20, borderRadius: "50%",
          background: "#fff", transition: "left .15s", boxShadow: "var(--shadow-sm)",
        }}/>
      </button>
    </div>
  );
}

// 8. USERS
function AdminUsers({ go }) {
  const users = [
    { name: "Rocío Méndez", email: "rmendez@villadelrosario.gob.ar", role: "Administradora", lastLogin: "22/05/2026 10:42", on: true },
    { name: "Leonardo Pérez", email: "lperez@villadelrosario.gob.ar", role: "Supervisor", lastLogin: "21/05/2026 18:03", on: true },
    { name: "Sandra Bertolino", email: "sbertolino@villadelrosario.gob.ar", role: "Operadora", lastLogin: "22/05/2026 09:17", on: true },
    { name: "Ezequiel Gómez", email: "egomez@villadelrosario.gob.ar", role: "Operador", lastLogin: "15/05/2026 16:28", on: true },
    { name: "Mariela Sosa", email: "msosa@villadelrosario.gob.ar", role: "Auditor", lastLogin: "10/05/2026 11:55", on: false },
  ];
  return (
    <div className="admin">
      <AdminSidebar go={go} current="admin-users"/>
      <div className="admin-main">
        <AdminHeader title="Usuarios administrativos" crumbs={["Inicio", "Usuarios"]}
          action={<button className="btn btn-dark btn-sm"><Icon name="plus" size={13}/> Invitar usuario</button>}/>
        <div className="admin-body fadein">
          <Card title="Equipo de la entidad" action={<span style={{fontSize: 13, color:"var(--ink-3)"}}>{users.length} usuarios · {users.filter(u=>u.on).length} activos</span>}>
            <table className="tbl">
              <thead><tr><th>Usuario</th><th>Rol</th><th>Último ingreso</th><th>Estado</th><th></th></tr></thead>
              <tbody>
                {users.map((u,i) => (
                  <tr key={i}>
                    <td>
                      <div style={{display:"flex", alignItems:"center", gap: 12}}>
                        <div style={{width: 36, height: 36, borderRadius:"50%", background:"var(--teal-50)", color:"var(--teal-700)", display:"flex", alignItems:"center", justifyContent:"center", fontWeight: 800}}>
                          {u.name.split(" ").map(p=>p[0]).slice(0,2).join("")}
                        </div>
                        <div>
                          <div style={{fontWeight: 600, color:"var(--teal-900)"}}>{u.name}</div>
                          <div style={{fontSize: 12.5, color:"var(--ink-3)"}}>{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td><span className="badge badge-neutral">{u.role}</span></td>
                    <td className="mono" style={{color:"var(--ink-3)"}}>{u.lastLogin}</td>
                    <td>{u.on ? <span className="badge badge-paid"><span className="dot"></span>Activo</span> : <span className="badge badge-neutral"><span className="dot"></span>Inactivo</span>}</td>
                    <td style={{textAlign:"right"}}>
                      <button className="btn btn-ghost btn-icon-only"><Icon name="edit" size={13}/></button>
                      <button className="btn btn-ghost btn-icon-only"><Icon name="trash" size={13}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, {
  AdminLoginScreen, AdminDashboard, AdminInfractions, AdminInfractionDetail,
  AdminPayments, AdminReports, AdminSettings, AdminUsers,
});
