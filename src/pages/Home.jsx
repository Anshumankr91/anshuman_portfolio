import Hero from '../components/Hero' 
import About from '../components/About'
 import Skill from '../components/Skill' 
 import Project from '../components/Project' 
 import Work from '../components/Work' 
 import Contact from '../components/Contact'
  import Footer from '../components/Footer' 
  const Home = () => { 
    return (
      //  <div>
      //    <Hero/>
      //     <About/>
      //      <Skill/> 
      //      <Project/>
      //       <Work/>
      //        <Contact/>
      //        <Footer/> 
      //        </div>
      <div>
  <section id="home"><Hero/></section>
  <section id="about"><About/></section>
  <section id="skill"><Skill/></section>
  <section id="project"><Project/></section>
  <section id="work"><Work/></section>
  <section id="contact"><Contact/></section>
  <Footer/>
</div>
       )
              }
   export default Home