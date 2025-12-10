import React from 'react'
import Header from '../components/home-page-components/header';
import Footer from '../components/home-page-components/footer-components/footer';
import FreAskQuestions from '../components/home-page-components/frequently-asked-auestions/fre-ask-questions';
import GetStarted from '../components/home-page-components/Get-Started-with-us/get-started';
import BlogSection from '../components/home-page-components/blogs/blog-section';
import ToolsAndTechnologies from '../components/home-page-components/tools-and-technologies/tools&technologies';
import FourBoxFormula from '../components/home-page-components/Four-Box-Formula/four-box-formula';
import EngagementModel from '../components/home-page-components/engagement-models/engagement-Model';
import Partnership from '../components/home-page-components/partnership';
import Statistics from '../components/home-page-components/statistics';
import Services from '../components/home-page-components/Services-section/services';
import Partner from '../components/home-page-components/partner';
const Home = () => {
  return (
    <div>
      <Header/>
      <Partner/>
      <Partnership/>
      <Statistics/>
      <Services/>
      <EngagementModel/>
      <FourBoxFormula/>
      <ToolsAndTechnologies/>
      <BlogSection/>
      <GetStarted/>
      <FreAskQuestions/>
      <Footer/>

    </div>
  )
}

export default Home;