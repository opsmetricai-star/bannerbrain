import { InfoPage } from "@/components/site/InfoPage";
import { homeSplits } from "@/content/home";
import { Pricing, Faq } from "@/components/site/sections";
export const metadata = { title: "Agency Partnership Program" };
export default function Page() {
  return (
    <InfoPage h1="Grow Your Agency with BannerBrain" sub="Register interest in working with us on onboarding, training and client volume."
      splits={homeSplits} form={{ kind: "agency", title: "Register agency interest", button: "Register", extra: "Tell us about your agency and clients" }}>
      <Pricing /><Faq />
    </InfoPage>
  );
}
