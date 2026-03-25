import { Users, ShieldCheck, PiggyBank } from "lucide-react";

export default function StepsSection() {
  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">
          Get Started in 3 Easy Steps
        </h2>
        <p className="text-gray-600 mb-12">
          Follow these simple steps to open your account and start saving with us.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Step 1 */}
          <div className="flex flex-col items-center">
            <Users className="w-16 h-16 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Consult With Team</h3>
            <p className="text-gray-600">
              Speak to our advisors and get personalized guidance.
            </p>
          </div>

          {/* Step 2 */}
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-16 h-16 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">KYC Verification</h3>
            <p className="text-gray-600">
              Secure and seamless identity verification process.
            </p>
          </div>

          {/* Step 3 */}
          <div className="flex flex-col items-center">
            <PiggyBank className="w-16 h-16 text-blue-600 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Start Your Savings</h3>
            <p className="text-gray-600">
              Begin your financial journey with confidence.
            </p>
          </div>
        </div>

        {/* New footer text */}
        <p className="text-gray-700 text-sm">
          Schedule an appointment with our specialist to discuss{" "}
          <a href="#contact" className="text-blue-600 font-medium hover:underline">
            contact us
          </a>
        </p>
      </div>
    </section>
  );
}
