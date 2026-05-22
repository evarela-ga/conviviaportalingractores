// === Mock data for ERIC portal ===
window.MOCK = (function(){
  const tipos = [
    { code: "VEL", label: "Exceso de velocidad", icon: "speed" },
    { code: "EST", label: "Estacionamiento indebido", icon: "park" },
    { code: "SEM", label: "Cruce de semáforo en rojo", icon: "light" },
    { code: "DOC", label: "Falta de documentación", icon: "doc" },
    { code: "CAS", label: "Falta de uso de casco", icon: "helmet" },
    { code: "CIN", label: "Falta de cinturón de seguridad", icon: "belt" },
    { code: "GIR", label: "Giro prohibido", icon: "turn" },
    { code: "RES", label: "Residuos en vía pública", icon: "trash" },
  ];

  const localidades = ["Villa del Rosario", "Río Primero", "Santiago Temple"];

  const direcciones = {
    "Villa del Rosario": [
      "Av. San Martín 1240",
      "Bv. Italia esq. 9 de Julio",
      "Ruta Prov. 13, km 2",
      "Calle Belgrano 880",
      "Av. Libertad 2300",
    ],
    "Río Primero": [
      "Bv. 25 de Mayo 412",
      "Ruta Nac. 19, km 38",
      "Calle Sarmiento 156",
      "Av. Mitre 980",
    ],
    "Santiago Temple": [
      "Calle Pública Norte 220",
      "Av. Centenario 730",
      "Ruta Prov. E-79, km 5",
      "Calle San Lorenzo 410",
    ],
  };

  const nombres = [
    "Mariana Pereyra", "Lucas Bustos", "Sofía Quiroga", "Diego Funes",
    "Carolina Vélez", "Federico Ludueña", "Romina Cabral", "Hernán Maldonado",
    "Valentina Acosta", "Joaquín Brizuela", "Camila Heredia", "Matías Olmedo",
  ];

  const patentes = [
    "AC 348 NX", "AE 712 RM", "AD 091 KT", "AF 526 PV", "AG 803 LJ",
    "AB 219 WS", "AH 477 ZF", "AE 905 QB", "AD 632 YH", "AF 188 MR",
  ];

  function rand(arr){ return arr[Math.floor(Math.random()*arr.length)];}
  function pad(n,l){ return String(n).padStart(l,"0");}

  // Deterministic seed via mulberry32 for stable mock data
  let _seed = 42;
  function rnd(){
    _seed |= 0; _seed = _seed + 0x6D2B79F5 | 0;
    let t = Math.imul(_seed ^ _seed >>> 15, 1 | _seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  function pick(arr){ return arr[Math.floor(rnd()*arr.length)]; }
  function pickN(arr, n){ const r=[]; for(let i=0;i<n;i++) r.push(arr[Math.floor(rnd()*arr.length)]); return r;}

  // Currently logged-in citizen
  const me = {
    dni: "32.487.901",
    nombre: "Mariana Pereyra",
    email: "mariana.pereyra@gmail.com",
    patente: "AC 348 NX",
    telefono: "+54 9 351 5872044",
    domicilio: "Av. San Martín 1240, Villa del Rosario",
  };

  const today = new Date(2026, 4, 22); // mayo 22 2026 (months are 0-indexed)
  function daysAgo(n){ const d = new Date(today); d.setDate(d.getDate()-n); return d;}
  function fmtDate(d){ return `${pad(d.getDate(),2)}/${pad(d.getMonth()+1,2)}/${d.getFullYear()}`;}
  function fmtDateTime(d){ return `${fmtDate(d)} · ${pad(d.getHours(),2)}:${pad(d.getMinutes(),2)}`;}
  function fmtMoney(n){
    return "$ " + n.toLocaleString("es-AR", { minimumFractionDigits: 0, maximumFractionDigits: 0});
  }

  function makeInfraccion(i, opts={}){
    const localidad = opts.localidad || pick(localidades);
    const tipo = opts.tipo || pick(tipos);
    const direccion = pick(direcciones[localidad]);
    const dayOff = opts.dayOff != null ? opts.dayOff : Math.floor(rnd()*60);
    const fecha = daysAgo(dayOff);
    fecha.setHours(8 + Math.floor(rnd()*12));
    fecha.setMinutes(Math.floor(rnd()*60));
    const montoBase = [12000, 18000, 25000, 32000, 48000, 65000, 95000][Math.floor(rnd()*7)];
    const descuentoActivo = dayOff <= 15;
    const descuentoPct = 30;
    const montoFinal = descuentoActivo ? Math.round(montoBase*(1-descuentoPct/100)) : montoBase;
    const estados = dayOff <= 15
      ? (rnd()<0.2 ? "paid" : (rnd()<0.1 ? "review" : "pending"))
      : (rnd()<0.4 ? "paid" : (rnd()<0.7 ? "expired" : "pending"));
    const vencimientoVoluntario = new Date(fecha); vencimientoVoluntario.setDate(vencimientoVoluntario.getDate()+15);
    const vencimientoFinal = new Date(fecha); vencimientoFinal.setDate(vencimientoFinal.getDate()+60);

    return {
      id: "INF-" + (10470 + i),
      acta: "A-" + (2026000 + i*7 + 13),
      tipo,
      localidad,
      direccion,
      lat: -31.55 + rnd()*0.6,
      lng: -63.4 + rnd()*0.6,
      fecha,
      infractor: opts.infractor || {
        nombre: pick(nombres),
        dni: pad(20000000 + Math.floor(rnd()*15000000), 8),
      },
      vehiculo: {
        patente: pick(patentes),
        marca: pick(["Volkswagen Gol","Toyota Corolla","Renault Sandero","Chevrolet Onix","Ford Ka","Fiat Cronos","Peugeot 208"]),
        color: pick(["Blanco","Gris","Rojo","Negro","Azul"]),
      },
      montoBase,
      descuentoActivo,
      descuentoPct,
      montoFinal,
      estado: opts.estado || estados,
      vencimientoVoluntario,
      vencimientoFinal,
      autoridad: pick(["Insp. R. Cabrera","Insp. M. Domínguez","Insp. L. Castelli","Insp. J. Ferreyra"]),
      evidencia: {
        foto: true,
        sello: Math.floor(rnd()*9000)+1000,
      },
    };
  }

  // Build a stable list
  const infractions = [];
  for (let i=0;i<48;i++) infractions.push(makeInfraccion(i));

  // Force first 3 to belong to the logged-in user with varied states & dates
  infractions[0] = makeInfraccion(0, {
    infractor: { nombre: me.nombre, dni: me.dni },
    localidad: "Villa del Rosario",
    tipo: tipos[0], dayOff: 4, estado: "pending"
  });
  infractions[0].vehiculo.patente = me.patente;
  infractions[0].montoBase = 48000;
  infractions[0].descuentoActivo = true;
  infractions[0].descuentoPct = 30;
  infractions[0].montoFinal = Math.round(48000*0.7);

  infractions[1] = makeInfraccion(1, {
    infractor: { nombre: me.nombre, dni: me.dni },
    localidad: "Río Primero",
    tipo: tipos[1], dayOff: 11, estado: "pending"
  });
  infractions[1].vehiculo.patente = me.patente;
  infractions[1].montoBase = 25000;
  infractions[1].descuentoActivo = true;
  infractions[1].descuentoPct = 30;
  infractions[1].montoFinal = Math.round(25000*0.7);

  infractions[2] = makeInfraccion(2, {
    infractor: { nombre: me.nombre, dni: me.dni },
    localidad: "Villa del Rosario",
    tipo: tipos[3], dayOff: 42, estado: "expired"
  });
  infractions[2].vehiculo.patente = me.patente;
  infractions[2].montoBase = 32000;
  infractions[2].descuentoActivo = false;
  infractions[2].montoFinal = 32000;

  // Admin pagos
  const pagos = [];
  let pagoIdx = 0;
  infractions.forEach(inf => {
    if (inf.estado === "paid"){
      const fp = new Date(inf.fecha); fp.setDate(fp.getDate()+Math.floor(rnd()*12)+1);
      pagos.push({
        id: "MP-" + pad(778100 + pagoIdx, 6),
        infraccion: inf.id,
        infractor: inf.infractor.nombre,
        fecha: fp,
        monto: inf.montoFinal,
        comision: Math.round(inf.montoFinal*0.039),
        medio: "Mercado Pago",
        estado: pagoIdx % 7 === 0 ? "pendiente_conciliacion" : "conciliado",
      });
      pagoIdx++;
    }
  });

  // KPIs derivados
  const kpi = (function(){
    const total = infractions.length;
    const pend = infractions.filter(i=>i.estado==="pending").length;
    const paid = infractions.filter(i=>i.estado==="paid").length;
    const exp = infractions.filter(i=>i.estado==="expired").length;
    const rev = infractions.filter(i=>i.estado==="review").length;
    const recaudado = infractions.filter(i=>i.estado==="paid").reduce((s,i)=>s+i.montoFinal,0);
    const pendienteCobro = infractions.filter(i=>i.estado!=="paid").reduce((s,i)=>s+i.montoFinal,0);
    return { total, pend, paid, exp, rev, recaudado, pendienteCobro };
  })();

  // Mensual data
  const mensual = [
    { mes: "Dic 25", n: 38, r: 1240000 },
    { mes: "Ene 26", n: 42, r: 1395000 },
    { mes: "Feb 26", n: 35, r: 1110000 },
    { mes: "Mar 26", n: 51, r: 1680000 },
    { mes: "Abr 26", n: 47, r: 1525000 },
    { mes: "May 26", n: 48, r: 1602000 },
  ];

  return {
    tipos, localidades, direcciones, nombres, patentes,
    me, infractions, pagos, kpi, mensual,
    today, fmtDate, fmtDateTime, fmtMoney,
  };
})();
