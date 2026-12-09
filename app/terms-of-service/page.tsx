import React from "react";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service | Liz Estrada Financial",
  description:
    "Review the terms of service for Liz Estrada Financial, covering the use of our website and our mortgage, credit repair, and business funding services.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <main className="pt-40 pb-24 bg-white min-h-screen">
      <div className="container-xl max-w-4xl mx-auto px-4 sm:px-6">
        <h1 className="font-serif font-bold text-4xl md:text-5xl text-gray-900 mb-8">
          Terms of Service
        </h1>
        
        <div className="space-y-8 text-gray-700 leading-relaxed text-lg">
          <p><strong>Effective Date:</strong> June 9, 2026</p>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using the services provided by Elite Integrity Solutions LLC (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you must not use our services or website.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Description of Services</h2>
            <p>
              Elite Integrity Solutions LLC provides credit repair, business funding consultation, and related financial services. We reserve the right to withdraw or amend our services, and any service or material we provide, in our sole discretion without notice.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Responsibilities</h2>
            <p className="mb-3">You agree to use our services only for lawful purposes and in accordance with these Terms of Service. You agree not to use the services:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>In any way that violates any applicable federal, state, local, or international law or regulation.</li>
              <li>To engage in any conduct that restricts or inhibits anyone&apos;s use or enjoyment of the services, or which, as determined by us, may harm the Company or users of the services.</li>
              <li>To impersonate or attempt to impersonate the Company, a Company employee, another user, or any other person or entity.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Communication and SMS Policy</h2>
            <p className="mb-4">
              By providing your contact information, you consent to receive communications from us, including email and SMS/text messages, regarding your inquiries, appointments, and service updates.
            </p>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Opting Out of SMS Communications</h3>
            <p className="mb-3">
              We respect your preferences regarding communication. <strong>You may opt-out of receiving SMS messages from us at any time. To stop receiving text messages, simply reply &quot;STOP&quot; to any message you receive from us.</strong> Upon receiving your &quot;STOP&quot; message, we will send a single confirmation message and will cease sending further SMS messages to your number unless you re-subscribe. Standard message and data rates may apply.
            </p>
            <p>
              Please review our Privacy Policy for more information on how we handle your data, including our strict policy against sharing your mobile information with third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Intellectual Property Rights</h2>
            <p>
              The services and their entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design, selection, and arrangement thereof) are owned by Elite Integrity Solutions LLC, its licensors, or other providers of such material and are protected by United States and international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Disclaimer of Warranties</h2>
            <p>
              Your use of our services is at your own risk. The services are provided on an &quot;as is&quot; and &quot;as available&quot; basis, without any warranties of any kind, either express or implied. Elite Integrity Solutions LLC makes no warranty or representation with respect to the completeness, security, reliability, quality, accuracy, or availability of the services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Limitation of Liability</h2>
            <p>
              In no event will Elite Integrity Solutions LLC, its affiliates, or their licensors, service providers, employees, agents, officers, or directors be liable for damages of any kind, under any legal theory, arising out of or in connection with your use, or inability to use, our services, any websites linked to it, any content on the website or such other websites, including any direct, indirect, special, incidental, consequential, or punitive damages.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Governing Law</h2>
            <p>
              These Terms of Service and any dispute or claim arising out of, or related to them, shall be governed by and construed in accordance with the internal laws of the state in which Elite Integrity Solutions LLC is registered, without giving effect to any choice or conflict of law provision or rule.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Changes to the Terms of Service</h2>
            <p>
              We may revise and update these Terms of Service from time to time in our sole discretion. All changes are effective immediately when we post them. Your continued use of our services following the posting of revised Terms of Service means that you accept and agree to the changes.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Contact Information</h2>
            <p className="mb-2">If you have any questions or comments about these Terms of Service, please contact us at:</p>
            <p className="font-bold">Elite Integrity Solutions LLC</p>
            <p>Email: liz@lizestrada.com</p>
            <p>Phone: (559) 737-0273</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Carrier Liability</h2>
            <p>
              Mobile carriers are not liable for delayed or undelivered messages.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Age Restriction</h2>
            <p>
              You must be at least 18 years of age to use our services and opt-in to our communications.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
