import AboutComponent from "@/components/aboutComponent/AboutComponent";
import ContactPage from "@/components/contact/Contact";


import HomeComponent from "@/components/homeComponent/HomeComponent";
import ProjectComponent from "@/components/projectComponent/ProjectComponent";
import Resume from "@/components/resume/Resume";
import Skills from "@/components/skills/Skills";

export default function Home() {
  return (
    <div className="w-full ">
      <HomeComponent />
      <AboutComponent />
      <Resume />
      <ProjectComponent />
      <Skills />
      <ContactPage />
    </div>
  );
}
