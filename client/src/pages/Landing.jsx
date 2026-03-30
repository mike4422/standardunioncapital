import HeroSlider from "../components/HeroSlider";
import AccountsSection from "../components/AccountsSection";
import MissionVisionSection from "../components/MissionVisionSection";
import InvestmentPlans from "../components/InvestmentPlans";
import CreditDebitCardSection from "../components/CreditDebitCardSection";
import WhyChooseUsSection from "../components/WhyChooseUsSection";
import JoinUsSection from "../components/JoinUsSection";
import StepsSection from "../components/StepsSection";
import CustomerFeedbackSection from "../components/CustomerFeedbackSection";
import ServicesSection from "../components/ServicesSection";
import ContactUsSection from "../components/ContactUsSection";
import PartnersSection from "../components/PartnersSection";
import LoanSection from "../components/LoanSection";

export default function Landing() {
  return (
    <div>
      <HeroSlider />
      <AccountsSection />
      <ServicesSection />
      <LoanSection />
      <MissionVisionSection />
      <PartnersSection />
      <InvestmentPlans />
      <CreditDebitCardSection />
      <WhyChooseUsSection />
      <JoinUsSection />
      <StepsSection />
      <CustomerFeedbackSection />
      <ContactUsSection />
      
    </div>
  );
}
