import Profile from "../components/Profile";
import WorkStrip from "../components/WorkStrip";
import Skills from "../components/Skills";
import About from "../components/About";
import Contact from "../components/Contact";
import { getConfigData } from "../data/configReader";

export default function Home() {
  const { projects, achievements } = getConfigData();

  return (
    <>
      <Profile />
      <WorkStrip id="projects" label="Projects" items={projects} viewLabel="Screenshot" />
      <Skills />
      <About />
      <WorkStrip
        id="achievements"
        label="Achievements"
        items={achievements}
        viewLabel="Certificate"
      />
      <Contact />
    </>
  );
}
