// === MAIN APP / ROUTER ===

function App() {
  const [screen, setScreen] = React.useState("home");
  const [activeInf, setActiveInf] = React.useState(window.MOCK.infractions[0]);

  // Scroll to top on screen change
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [screen]);

  function go(s) { setScreen(s); }

  let body = null;
  switch (screen) {
    // Public
    case "home":         body = <HomeScreen go={go}/>; break;
    case "login":        body = <LoginScreen go={go} onLogin={() => go("search")}/>; break;
    case "search":       body = <SearchScreen go={go}/>; break;
    case "results":      body = <ResultsScreen go={go} setActiveInf={setActiveInf}/>; break;
    case "detail":       body = <DetailScreen go={go} inf={activeInf} setActiveInf={setActiveInf}/>; break;
    case "payment":      body = <PaymentScreen go={go} inf={activeInf}/>; break;
    case "confirm":      body = <ConfirmScreen go={go} inf={activeInf}/>; break;

    // Admin
    case "admin-login":             body = <AdminLoginScreen go={go} onLogin={() => go("admin-dashboard")}/>; break;
    case "admin-dashboard":         body = <AdminDashboard go={go}/>; break;
    case "admin-infractions":       body = <AdminInfractions go={go} setActiveInf={setActiveInf}/>; break;
    case "admin-infraction-detail": body = <AdminInfractionDetail go={go} inf={activeInf}/>; break;
    case "admin-payments":          body = <AdminPayments go={go}/>; break;
    case "admin-reports":           body = <AdminReports go={go}/>; break;
    case "admin-settings":          body = <AdminSettings go={go}/>; break;
    case "admin-users":             body = <AdminUsers go={go}/>; break;

    default: body = <HomeScreen go={go}/>;
  }

  // Show floating scope toggle to flip between flows quickly (prototype helper)
  const isAdmin = screen.startsWith("admin");
  return (
    <div className="app">
      {body}
      <div className="scope-toggle">
        <button className={!isAdmin ? "on" : ""} onClick={() => go("home")}>Portal infractor</button>
        <button className={isAdmin ? "on" : ""} onClick={() => go("admin-dashboard")}>Panel ERIC</button>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
