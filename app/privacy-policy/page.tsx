import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Liz Estrada Financial",
  description:
    "How Liz Estrada Financial collects, uses and protects your personal information across its mortgage, credit repair and business funding services.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="pt-40 pb-24 bg-white min-h-screen">
      <div className="container-xl max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="font-serif font-bold text-4xl md:text-5xl text-gray-900 mb-8">
          Privacy Policy
        </h1>
        
        <div className="space-y-8 text-gray-700 leading-relaxed text-lg">
          <p><strong>Effective Date:</strong> June 9, 2026</p>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
            <p>
              Welcome to Elite Integrity Solutions LLC. We respect your privacy and are committed to protecting your personal data. This Privacy Policy will inform you as to how we look after your personal data when you visit our website, use our services, or communicate with us, and tell you about your privacy rights and how the law protects you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
            <p className="mb-3">We may collect, use, store, and transfer different kinds of personal data about you, which we have grouped together as follows:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier, title, and date of birth.</li>
              <li><strong>Contact Data</strong> includes billing address, email address, and telephone numbers.</li>
              <li><strong>Technical Data</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location, and other technology on the devices you use to access our website.</li>
              <li><strong>Usage Data</strong> includes information about how you use our website, products, and services.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h2>
            <p className="mb-3">We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
              <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
              <li>Where we need to comply with a legal obligation.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Mobile Information Sharing Policy</h2>
            <p className="font-bold mb-4">
              We do not share, sell, or disclose mobile phone information to third parties for marketing or promotional purposes. All information collected is used solely for the purpose of communicating with the client regarding their inquiries, appointments, and service updates.
            </p>
            <h3 className="text-xl font-bold text-gray-900 mb-3">SMS Communications and Opting Out</h3>
            <p className="mb-3">
              If you have provided us with your mobile phone number, we may use it to send you SMS messages relating to your inquiries, appointments, or updates about your requested services.
            </p>
            <p className="font-bold mb-3">
              You may opt-out of receiving SMS communications from us at any time. To opt-out, simply reply &quot;STOP&quot; to any text message you receive from us.
            </p>
            <p>
              After you send the SMS message &quot;STOP&quot; to us, we will send you an SMS message to confirm that you have been unsubscribed. After this, you will no longer receive SMS messages from us. If you want to join again, just sign up as you did the first time and we will start sending SMS messages to you again.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Security</h2>
            <p>
              We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered, or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors, and other third parties who have a business need to know.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Data Retention</h2>
            <p>
              We will only retain your personal data for as long as reasonably necessary to fulfill the purposes we collected it for, including for the purposes of satisfying any legal, regulatory, tax, accounting, or reporting requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Your Legal Rights</h2>
            <p>
              Under certain circumstances, you have rights under data protection laws in relation to your personal data, including the right to request access, correction, erasure, restriction, transfer, to object to processing, to portability of data and (where the lawful ground of processing is consent) to withdraw consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Contact Us</h2>
            <p className="mb-2">If you have any questions about this Privacy Policy or our privacy practices, please contact us at:</p>
            <p className="font-bold">Elite Integrity Solutions LLC</p>
            <p>Email: liz@lizestrada.com</p>
            <p>Phone: (559) 737-0273</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Cookies and Tracking</h2>
            <p>
              We may use cookies and similar tracking technologies to enhance your experience on our website, analyze trends, and track users&apos; movements around the website. You can control the use of cookies at the individual browser level.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
