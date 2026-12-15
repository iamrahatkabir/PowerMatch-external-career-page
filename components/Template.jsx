import Nav from './sections/Nav';
import Hero from './sections/Hero';
import RemoteIntro from './sections/RemoteIntro';
import Stats from './sections/Stats';
import About from './sections/About';
import Product from './sections/Product';
import Process from './sections/Process';
import Salary from './sections/Salary';
import Videos from './sections/Videos';
import Team from './sections/Team';
import Reviews from './sections/Reviews';
import Loenseddel from './sections/Loenseddel';
import Benefits from './sections/Benefits';
import Location from './sections/Location';
import CtaBottom from './sections/CtaBottom';
import Fab from './sections/Fab';
import Footer from './sections/Footer';

// Page markup in original order. Sections inside the pm-flow wrapper reorder/hide
// themselves per site + A/B variant via v.ord (CSS order) and v.disp (display).
export default function Template({ v }) {
  return (
    <>
      <Nav v={v} />
      <Hero v={v} />
      <div className={`pm-flow ${v.vclass}`} style={{ display: "flex", flexDirection: "column" }}>
        <RemoteIntro v={v} />
        <Stats v={v} />
        <About v={v} />
        <Product v={v} />
        <Process v={v} />
        <Salary v={v} />
        <Videos v={v} />
        <Team v={v} />
        <Reviews v={v} />
        <Loenseddel v={v} />
        <Benefits v={v} />
        <Location v={v} />
        <CtaBottom v={v} />
      </div>
      <Fab v={v} />
      <Footer v={v} />
    </>
  );
}
