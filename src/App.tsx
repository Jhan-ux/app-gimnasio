import { useState } from "react";
import {
  LuBell,
  LuCalendarDays,
  LuCamera,
  LuChartNoAxesColumnIncreasing,
  LuChevronDown,
  LuChevronLeft,
  LuDumbbell,
  LuEye,
  LuEyeOff,
  LuHouse,
  LuLockKeyhole,
  LuMail,
  LuMenu,
  LuUserRound,
  LuUtensils,
} from "react-icons/lu";
import { FaFacebook, FaInstagram, FaTiktok, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import shellLogo from "./imports/Logo_met_lico_de_gimnasio_GYM-BROS__3_-3.png";
import shellAvatar from "./imports/Press_de_banca_anat_mico_con_pecho_resaltado-1.png";
import loginLogo from "./imports/Logo_met_lico_de_gimnasio_GYM-BROS__3_-4.png";

type Screen =
  | "login"
  | "home"
  | "routines"
  | "nutrition"
  | "progress"
  | "profile"
  | "notifications"
  | "personal"
  | "training"
  | "evaluation"
  | "gym";

const meals = [
  {
    name: "Desayuno",
    time: "08:00",
    kcal: "919.2 kcal",
    foods: [
      ["Clara de huevo", "420.0 gramos", "214.2 kcal · Proteínas 45.8 g · Carbohidratos 2.9 g · Grasas 0.8 g · Fibra 0.0 g"],
      ["Arroz blanco", "105.0 gramos", "375.9 kcal · Proteínas 8.2 g · Carbohidratos 81.5 g · Grasas 0.7 g · Fibra 0.0 g"],
      ["Chirimoya", "105.0 gramos", "75.6 kcal · Proteínas 2.0 g · Carbohidratos 22.7 g · Grasas 0.3 g · Fibra 4.2 g"],
      ["Palta", "195.0 gramos", "253.5 kcal · Proteínas 3.3 g · Carbohidratos 10.9 g · Grasas 24.4 g · Fibra 0.0 g"],
    ],
    total: "Total planificado: 919.2 Kcal · Proteínas 59.3 g · Carbohidratos 118.0 g · Grasas 26.3 g · Fibra 4.2 g",
  },
  {
    name: "Almuerzo",
    time: "13:00",
    kcal: "1183.3 kcal",
    foods: [
      ["Alas de pollo", "145.0 gramos", "321.9 kcal · Proteínas 26.5 g · Carbohidratos 0.0 g · Grasas 23.2 g · Fibra 0.0 g"],
      ["Fideos", "160.0 gramos", "539.2 kcal · Proteínas 15.0 g · Carbohidratos 124.3 g · Grasas 0.3 g · Fibra 5.1 g"],
      ["Brócoli", "925.0 gramos", "296.0 kcal · Proteínas 36.1 g · Carbohidratos 37.0 g · Grasas 12.0 g · Fibra 6.5 g"],
      ["Ajonjolí", "5.0 gramos", "26.3 kcal · Proteínas 0.9 g · Carbohidratos 1.2 g · Grasas 2.5 g · Fibra 0.6 g"],
    ],
    total: "Total planificado: 1183.3 Kcal · Proteínas 78.5 g · Carbohidratos 162.5 g · Grasas 38.0 g · Fibra 12.2 g",
  },
  {
    name: "Cena",
    time: "20:00",
    kcal: "893.3 kcal",
    foods: [
      ["Anchoveta", "195.0 gramos", "304.2 kcal · Proteínas 37.2 g · Carbohidratos 0.0 g · Grasas 16.0 g · Fibra 0.0 g"],
      ["Avena en hojuelas", "165.0 gramos", "549.5 kcal · Proteínas 21.9 g · Carbohidratos 119.1 g · Grasas 6.6 g · Fibra 17.5 g"],
      ["Apio", "5.0 gramos", "0.4 kcal · Proteínas 0.1 g · Carbohidratos 0.2 g · Grasas 0.0 g · Fibra 0.1 g"],
      ["Aceite de girasol", "5.0 gramos", "44.2 kcal · Proteínas 0.0 g · Carbohidratos 0.0 g · Grasas 5.0 g · Fibra 0.0 g"],
    ],
    total: "Total planificado: 898.3 Kcal · Proteínas 59.2 g · Carbohidratos 119.3 g · Grasas 27.6 g · Fibra 17.6 g",
  },
];

const personalFields = [
  ["Nombres", "David Perezz"],
  ["Apellidos", "Perezz"],
  ["Apodo / Nickname", "@Davidp"],
  ["Fecha de cumpleaños", "1998 - 04 - 15"],
  ["Tipo", "PASAPORTE"],
  ["Número de doc.", "74581236"],
  ["Correo eléctronico", "david@gmail.com", "juan@gmail.com"],
  ["Teléfono / WhatsApp", "987654321"],
  ["Dirección de residencia", "Av. Los Olivos 100"],
];

const measureFields = [
  ["Peso (kg)", "78.00"],
  ["Altura (cm)", "163.00"],
  ["Grasa Corporal (%)", "20.00"],
  ["Masa muscular (kg)", "55.00"],
  ["Cintura (cm)", "80.00"],
  ["Pecho (cm)", "96.00"],
  ["Brazo (cm)", "38.00"],
  ["Muslo (cm)", "60.00"],
  ["Cadera (cm)", "130.00"],
];

function Logo({ src = "/assets/gym-bros-logo.png" }: { src?: string }) {
  return <img className="logo" src={src} alt="GYM-BROS" />;
}

function Header({
  setScreen,
  title,
  back,
  logoSrc,
  avatarSrc = "/assets/profile-avatar.png",
}: {
  setScreen: (screen: Screen) => void;
  title?: string;
  back?: Screen;
  logoSrc?: string;
  avatarSrc?: string;
}) {
  return (
    <header className="header">
      <button className="icon-button" onClick={() => setScreen(back || "home")} aria-label={back ? "Volver" : "Inicio"}>
        {back ? <LuChevronLeft /> : <LuMenu />}
      </button>
      {title ? <strong>{title}</strong> : <Logo src={logoSrc} />}
      <div className="header-actions">
        <button className="icon-button notification-button" onClick={() => setScreen("notifications")} aria-label="Notificaciones">
          <LuBell />
          <span className="notification-dot" />
        </button>
        <button className="header-avatar" onClick={() => setScreen("profile")} aria-label="Abrir perfil">
          <img src={avatarSrc === shellAvatar ? "/assets/header-avatar-440a258b.png" : avatarSrc} alt="" />
        </button>
      </div>
    </header>
  );
}

function BottomNav({ current, setScreen }: { current: Screen; setScreen: (screen: Screen) => void }) {
  const links: [Screen, string, React.ReactNode][] = [
    ["home", "INICIO", <LuHouse />],
    ["routines", "EJERCICIOS", <LuDumbbell />],
    ["nutrition", "NUTRICIÓN", <LuUtensils />],
    ["progress", "PROGRESO", <LuChartNoAxesColumnIncreasing />],
    ["profile", "PERFIL", <LuUserRound />],
  ];
  return (
    <nav className="bottom-nav">
      {links.map(([screen, label, icon]) => (
        <button className={current === screen ? "active" : ""} onClick={() => setScreen(screen)} key={screen}>
          <span>{icon}</span>
          {label}
        </button>
      ))}
    </nav>
  );
}

function Shell({
  screen,
  setScreen,
  children,
}: {
  screen: Screen;
  setScreen: (screen: Screen) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="app-shell">
      <Header setScreen={setScreen} logoSrc={shellLogo} avatarSrc={shellAvatar} />
      <main>{children}</main>
      <BottomNav current={screen} setScreen={setScreen} />
    </div>
  );
}

function Login({ onLogin }: { onLogin: () => void }) {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <main className="login-screen">
      <Logo src={loginLogo} />
      <form
        className="login-card"
        onSubmit={(event) => {
          event.preventDefault();
          onLogin();
        }}
      >
        <h1>BIENVENIDO DE NUEVO,<br />BRO</h1>
        <div className="login-field">
          <LuMail />
          <input aria-label="Correo electrónico" type="email" placeholder="Correo electrónico" />
        </div>
        <div className="login-field password-field">
          <LuLockKeyhole />
          <input aria-label="Contraseña" type={showPassword ? "text" : "password"} placeholder="Contraseña" />
          <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}>
            {showPassword ? <LuEyeOff /> : <LuEye />}
          </button>
        </div>
        <button type="button" className="forgot">¿Olvidastes tu contraseña?</button>
        <button className="primary">INICIAR SESIÓN</button>
      </form>
      <strong className="social-title">SÍGUENOS EN NUESTRAS REDES SOCIALES</strong>
      <div className="socials" aria-label="Redes sociales">
        <button type="button" aria-label="Instagram"><FaInstagram /></button>
        <button type="button" aria-label="Facebook"><FaFacebook /></button>
        <button type="button" aria-label="TikTok"><FaTiktok /></button>
        <button type="button" aria-label="WhatsApp"><FaWhatsapp /></button>
        <button type="button" aria-label="YouTube"><FaYoutube /></button>
      </div>
    </main>
  );
}

function Home({ setScreen }: { setScreen: (screen: Screen) => void }) {
  return (
    <Shell screen="home" setScreen={setScreen}>
      <section className="home-intro">
        <h1>HOLA, <b>Juan</b></h1>
        <p>Es hora de romperla. Sin excusas.</p>
      </section>
      <button className="calendar-card">
        <span className="red-icon"><LuCalendarDays /></span>
        <span><b>CALENDARIO DE ENTRENAMIENTO</b><small>SEPTIEMBRE 2026</small></span>
        <LuChevronDown />
      </button>
      <button className="hero-card" onClick={() => setScreen("routines")}>
        <img src="/assets/routine-hero.jpg" alt="" />
        <span>RUTINA RESISTENCIA<small>42 MIN · DURACIÓN TOTAL</small></span>
        <b aria-hidden="true">
          <img src="/assets/routine-card-arrow-3a252c77.png" alt="" style={{ width: 20, height: 20, objectFit: "contain", opacity: 1 }} />
        </b>
      </button>
      <div className="section-title"><h2>RUTINA ASIGNADA</h2><button onClick={() => setScreen("routines")}>VER DETALLES</button></div>
      <button className="list-card" onClick={() => setScreen("routines")}>
        <span className="red-icon">↗</span><span><b>RUTINA<br />GANACIA_MUSCULAR</b><small>6 días/semana · 36 min por sesión</small></span><span>›</span>
      </button>
      <div className="section-title"><h2>ÚLTIMO PROGRESO</h2><button onClick={() => setScreen("progress")}>VER HISTORIAL</button></div>
      <div className="stats two">
        <div><small>PESO</small><b>78.0 KG</b></div>
        <div><small>GRASA CORPORAL</small><b>20.0 %</b></div>
      </div>
      <button className="gym-banner" onClick={() => setScreen("gym")}><b>GYM BROS</b><small>Horarios · Lima · contactos</small><span>›</span></button>
    </Shell>
  );
}

function Routines({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [sets, setSets] = useState([false, false, false, false]);
  const [complete, setComplete] = useState(false);
  const [info, setInfo] = useState(false);
  return (
    <Shell screen="routines" setScreen={setScreen}>
      <div className="routine-cover"><img src="/assets/health-routine.jpg" alt="" /></div>
      <div className="day-tabs">
        {["Día 1", "Día 2", "Día 3", "Día 4", "Día 1"].map((day, index) => <button className={index === 3 ? "active" : ""} key={index}>{day}<small>{index === 3 ? "Activo" : "Pendiente"}</small></button>)}
      </div>
      <h1 className="page-title">DÍA 4&nbsp; 3 EJERCISIOS</h1>
      <article className={`exercise-card ${complete ? "completed" : ""}`}>
        <div className="exercise-heading">
          <button className="check" onClick={() => setComplete(!complete)}>{complete ? "✓" : "1"}</button>
          <div><h2>1. Press guillotina con barra</h2><p>Ejercicio de fuerza</p></div>
        </div>
        <div className="tags"><span>pecho</span><span>avanzado</span><span>fuerza</span></div>
        <img src="/assets/press-guillotina.jpg" alt="Press guillotina con barra" />
        <div className="exercise-stats">
          <div><b>4</b><small>Series</small></div><div><b>10</b><small>Repeticiones</small></div><div><b>90 s</b><small>Descanso</small></div><div><b>0.00</b><small>Peso (Kg)</small></div>
        </div>
        <div className="set-checks">
          {sets.map((done, index) => <button className={done ? "done" : ""} onClick={() => setSets(sets.map((item, i) => i === index ? !item : item))} key={index}>SERIE {index + 1}{done ? " ✓" : ""}</button>)}
        </div>
      </article>
      <button className="accordion-title" onClick={() => setInfo(!info)}><span>i</span><span><b>Ver información del ejercicio</b><small>Técnica, consejos y músculos trabajados</small></span><span>{info ? "⌃" : "⌄"}</span></button>
      {info && <article className="info-panel">
        <label>EQUIPAMIENTO</label><p>barra</p>
        <label>DESCRIPCIÓN</label><p>Variante del press de banca en la que la barra baja hacia la parte alta del pecho y el cuello, con los codos abiertos, para enfatizar la parte superior del pectoral.</p>
        <label>COMO REALIZARLO</label><p>Túmbate en un banco plano con los pies apoyados en el suelo y la espalda pegada al banco. Toma la barra con agarre prono, algo más ancho que los hombros. Saca la barra del soporte y bájala lentamente hacia la parte alta del pecho, cerca de la base del cuello, con los codos abiertos hacia los lados. Detente justo antes del contacto y empuja la barra hasta extender los brazos. Repite el número de repeticiones indicado. Precaución: Mantén los omóplatos juntos y los pies firmes, no rebotes la barra y usa topes de seguridad o un compañero con cargas altas.</p>
        <label>INDICACIONES</label><p>Peso pendiente de asignación por el entrenador. Día semanal: Jueves.</p>
        <label>GRUPO MUSCULAR</label><p>pecho</p>
      </article>}
    </Shell>
  );
}

function Nutrition({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [openMeal, setOpenMeal] = useState<number | null>(null);
  const [consumed, setConsumed] = useState<boolean[]>([false, false, false]);
  const [showData, setShowData] = useState(false);
  const [saved, setSaved] = useState(false);
  return (
    <Shell screen="nutrition" setScreen={setScreen}>
      <section className="nutrition-hero">
        <img src="/assets/nutrition.jpg" alt="" />
        <div><h1>Come mejor<br /><em>Logra más</em></h1><p>Planes personalizados<br />para un mejor tú</p></div>
      </section>
      <div className="action-row"><button className="primary">Generar plan alimentario</button><button onClick={() => setShowData(!showData)}>Editar datos alimentarios</button></div>
      {showData && <form className="form-card" onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
        <h2>DATOS ALIMENTARIOS</h2>
        <label>Sexo para el cálculo<select defaultValue="Masculino"><option>Masculino</option></select></label>
        <label>Requiere plan clínico (según revisión)<select defaultValue="NO"><option>NO</option></select></label>
        <label>Apto para plan general (según revisión)<select defaultValue="SÍ"><option>SÍ</option></select></label>
        <fieldset><legend>Preferencias e intolerancias</legend>{["Arroz blanco", "Avena en hojuelas", "Choclo", "Fideos", "Harina de maíz", "Harina de trigo", "Azúcar rubia", "Azúcar blanca"].map((food, i) => <label className="check-label" key={food}><input type="checkbox" defaultChecked={i < 2} />{food}</label>)}</fieldset>
        <button className="primary">GUARDAR DATOS ALIMENTARIOS</button>{saved && <p className="saved">DATOS ALIMENTARIOS GUARDADOS</p>}
      </form>}
      <section className="plan-head"><small>Plan ganancia_muscular</small><b>ganancia muscular</b><span>2026-10-28&nbsp;&nbsp;&nbsp; 2026-11-03</span><h2>Tu plan del día</h2><p>Día 1 de 7 . 2026-10-28</p></section>
      {meals.map((meal, index) => <article className={`meal-card ${consumed[index] ? "consumed" : ""}`} key={meal.name}>
        <button className="meal-summary" onClick={() => setOpenMeal(openMeal === index ? null : index)}>
          <span className="meal-time">{meal.time}</span><span><b>{meal.name}</b><small>{meal.kcal}</small></span><span>{openMeal === index ? "⌃" : "⌄"}</span>
        </button>
        <ul>{meal.foods.slice(0, 3).map(food => <li key={food[0]}><span>· {food[0]}</span><small>{food[1]}</small></li>)}</ul>
        <button className="consume" onClick={() => setConsumed(consumed.map((item, i) => i === index ? !item : item))}>{consumed[index] ? "COMIDA CONSUMIDA ✓" : "MARCAR COMO CONSUMIDA"}</button>
        {openMeal === index && <div className="meal-detail">
          <h3>{meal.name}</h3><b>{meal.time}:00</b>
          {meal.foods.map(food => <div className="food-detail" key={food[0]}><b>{food[0]}</b><p>Porción: {food[1]}<br />{food[2]}</p><small>Notas y detalle nutricional</small></div>)}
          <p className="meal-total">{meal.total}</p>
        </div>}
      </article>)}
      <div className="macro-card"><h3>PLANIFICADO / OBJETIVO DIARIO</h3><p>Energía: 3000.8 / 3144.5 kcal</p><p>Proteínas: 197.1 / 196.5 g</p><p>Carbohidratos: 399.8 / 393.1 g</p><p>Grasas: 91.9 / 87.3 g</p><p>Fibra planificada: 34.0 g</p></div>
    </Shell>
  );
}

function Progress({ setScreen }: { setScreen: (screen: Screen) => void }) {
  return (
    <Shell screen="progress" setScreen={setScreen}>
      <div className="progress-title"><div><h1>TU PROGRESO</h1><p>Juan Perez</p></div><button onClick={() => setScreen("evaluation")}>Nueva evaluación</button></div>
      <section className="weight"><small>PESO ACTUAL</small><b>78.5 kg</b><p>Última evaluacion 2026-09-02</p></section>
      <button className="primary full" onClick={() => setScreen("routines")}>GENERAR NUEVA RUTINA</button>
      <p className="center-note">0 generadas este mes. Puedes generar hasta 3 rutinas al mes</p>
      <section className="composition"><h2>COMPOSICIÓN CORPORAL</h2><div className="stats"><div><b>34.0 kg</b><small>Masa muscular</small></div><div><b>14.3 kg</b><small>Grasa corporal</small></div><div><b>64.2 kg</b></div><div><b>253422.0<br />kg/m²</b><small>IMC<br />Obesidad</small></div><div><b>18.2 %</b><small>Grasa Corporal</small></div><div><b>34.0 kg</b><small>Masa muscular</small></div><div><b>1.8 cm</b><small>Altura</small></div></div></section>
      <button className="list-card">Registros de procesos</button>
      <button className="outline full" onClick={() => setScreen("evaluation")}>ACTUALIZAR EVALUACIÓN ACTUAL</button>
    </Shell>
  );
}

function Profile({ setScreen, logout }: { setScreen: (screen: Screen) => void; logout: () => void }) {
  const cards: [Screen, string, string][] = [
    ["personal", "DATOS PERSONALES", "Consulta y edita tu informacion personal y de contacto."],
    ["training", "MI PERFIL DE ENTRENAMIENTO", "Objetivo, experiencia, disponibilidad y restricciones."],
    ["evaluation", "MI EVALUACIÓN FÍSICA", "Registra o actualiza tus medidas corporales."],
    ["gym", "MI GIMNASIO", "Titan Gym"],
  ];
  return (
    <Shell screen="profile" setScreen={setScreen}>
      <section className="profile-head">
        <div className="avatar">
          <img src="/assets/profile-avatar.png" alt="David Perezz" />
          <button aria-label="Cambiar foto de perfil"><LuCamera /></button>
        </div>
        <h1> Juan Perezz</h1><b>PROMESA DEL GYM</b><p>La disciplina ya empieza a marar tu camino</p>
      </section>
      <div className="profile-cards">{cards.map(([screen, title, text]) => <button onClick={() => setScreen(screen)} key={screen}><b>{title}</b><span>{text}</span></button>)}</div>
      <button className="outline full" onClick={logout}>CERRAR SESIÓN</button>
    </Shell>
  );
}

function Personal({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [editing, setEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  return <div className="app-shell subpage"><Header setScreen={setScreen} title={editing ? "EDITAR DATOS PERSONALES" : "DATOS PERSONALES"} back="profile" /><main>
    <section className="identity"><h1>JUAN PEREZZ</h1><b>@juanp</b><span>SOCIO ACTIVO</span></section>
    {editing ? <form className="form-card" onSubmit={(e) => { e.preventDefault(); setSaved(true); setEditing(false); }}>{personalFields.map(([label, value]) => <label key={label}>{label}<input defaultValue={value} /></label>)}<button className="primary">GUARDAR CAMBIOS</button></form> :
      <section className="details-card">{personalFields.map(([label, value, displayValue = value]) => <div key={label}><small>{label.toUpperCase()}</small><b>{displayValue}</b></div>)}<button className="primary" onClick={() => setEditing(true)}>EDITAR INFORMACIÓN</button>{saved && <p className="saved">CAMBIOS GUARDADOS</p>}</section>}
  </main></div>;
}

function Training({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const fields = [["OBJETIVO", "Ganancai muscular"], ["EXPERIENCIA", "2años"], ["ACTIVIDAD DIARIA", "Moderamente activo"], ["DIAS DISPONIBLES", "Lunes - Martes - Miercoles - Juves - Viernes - Sabado"], ["TIEMPO POR SESIÓN", "120 min"], ["RESTRICCIONES", "Sin restriciones"]];
  return <div className="app-shell subpage"><Header setScreen={setScreen} title="MI PERFIL DE ENTRENAMIENTO" back="profile" /><main><section className="details-card">{fields.map(([label, value]) => <label key={label}>{label}<select defaultValue={value}><option>{value}</option></select></label>)}<button className="primary">EDITAR PEFIL DE ENTRENAMIENTO</button></section></main></div>;
}

function Evaluation({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const [isNew, setIsNew] = useState(false);
  const [saved, setSaved] = useState(false);
  return <div className="app-shell subpage"><Header setScreen={setScreen} title={isNew ? "Registrar nuevas medidas" : "Editar últimas medidas"} back="profile" /><main>
    <p className="form-intro">{isNew ? "Completa todas las medidas para registrar tu evaluación." : "Evaluación del 2026-10-28. Modifica las medidas que deseas corregir."}</p>
    <form className="form-card" onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>{measureFields.map(([label, value]) => <label key={label}>{label}<input type="number" step="0.01" defaultValue={isNew ? "" : value} /></label>)}<h2>Perfil de entrenamiento</h2>{[["Experiencia", "2 años"], ["Actividad diaria", "Moderamente activo"], ["Objetivo", "Ganancia muscular"], ["Restricciones", "Sin restricciones"], ["Edad", "28"], ["Días por semana", "6"], ["Días disponibles", "Lunes, Martes, Miércoles, Jueves, Viernes, Sábado"], ["Tiempo por sesión (min)", "120"]].map(([label, value]) => <label key={label}>{label}<input defaultValue={value} /></label>)}<button className="primary">GUARDAR CAMBIOS</button>{saved && <p className="saved">CAMBIOS GUARDADOS</p>}</form>
    <button className="text-button" onClick={() => { setIsNew(!isNew); setSaved(false); }}>{isNew ? "EDITAR ULTIMAS MEDIDAS" : "REGISTRAR NUEVAS MEDIDAS"}</button>
  </main></div>;
}

function Gym({ setScreen }: { setScreen: (screen: Screen) => void }) {
  const details = [["GERENTE", "Carlos Mendoza"], ["REGIÓN", "Lima"], ["DIRECCIÓN", "Av. Principal 123, Lima"], ["TELÉFONO", "999888777"], ["CORREO", "central@gymbros.test"], ["SITIO WEB", "https://gymbros.test"], ["HORARIO", "Lunes: 06:00 - 22:00"], ["HORARIO", "Martes: 06:00 - 22:00"], ["HORARIO", "Miércoles: 06:00 - 22:00"], ["HORARIO", "Jueves: 06:00 - 22:00"], ["HORARIO", "Viernes: 06:00 - 22:00"], ["HORARIO", "Sábado: 07:00 - 20.00"]];
  return <div className="app-shell subpage"><Header setScreen={setScreen} title="GYM BROS" back="profile" /><main><Logo /><section className="details-card gym-details">{details.map(([label, value], i) => <div key={label + i}><small>{label}</small><b>{value}</b></div>)}</section><button className="outline full" onClick={() => setScreen("profile")}>CERRAR</button></main></div>;
}

function Notifications({ setScreen }: { setScreen: (screen: Screen) => void }) {
  return <div className="app-shell subpage"><Header setScreen={setScreen} title="NOTIFICACIONES" back="home" /><main className="notifications">{Array.from({ length: 8 }).map((_, i) => <article key={i}><span>i</span><div><h2>LA SUSCRIPCIÓN DE TU EMPRESA ESTA POR VENCER</h2><time>2026 - 11 - 04 08:00:02</time><p>La suscripción de Apex Strength Gym vence el 2026-11-09.<br />Faltan 5 días.</p></div></article>)}</main></div>;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  if (screen === "login") return <Login onLogin={() => setScreen("home")} />;
  if (screen === "home") return <Home setScreen={setScreen} />;
  if (screen === "routines") return <Routines setScreen={setScreen} />;
  if (screen === "nutrition") return <Nutrition setScreen={setScreen} />;
  if (screen === "progress") return <Progress setScreen={setScreen} />;
  if (screen === "profile") return <Profile setScreen={setScreen} logout={() => setScreen("login")} />;
  if (screen === "personal") return <Personal setScreen={setScreen} />;
  if (screen === "training") return <Training setScreen={setScreen} />;
  if (screen === "evaluation") return <Evaluation setScreen={setScreen} />;
  if (screen === "gym") return <Gym setScreen={setScreen} />;
  return <Notifications setScreen={setScreen} />;
}
