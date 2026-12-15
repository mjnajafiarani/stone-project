import Hero from "../../components/Hero";
import WhatWeDo from "../../components/WhatWeDo";

import AdvisorForm from "../../components/AdvisorForm";
import Services from "../../components/Services";
import StoneShowcase from "../../components/StoneShowcase";
import StonePrices from "../../components/StonePrices";
import InspectionProcess from "../../components/InspectionProcess";

function HomePage() {
  return (
    <main>
      <Hero />
      <WhatWeDo />

      <AdvisorForm />
      <Services />
      <StoneShowcase />
      <StonePrices />
      <InspectionProcess />
    </main>
  );
}

export default HomePage;
