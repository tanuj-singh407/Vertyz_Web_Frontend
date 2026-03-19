import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

const TermsAndConditions = () => {
  return (
    <>
      <header className="mb-5">
        <NavBar />
      </header>

      <div className="bg-white min-h-screen py-12 px-4 md:px-20">
        <div className="max-w-5xl mx-auto">

          <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>

          <p className="text-gray-600 mb-6">
            <strong>Vertyz LLC</strong><br />
            Effective Date: 03/15/2026 <br />
            Last Updated: 04/15/2026
          </p>

          <p className="text-gray-700 mb-6">
            These Terms of Service (“Terms”) govern your use of the Vertyz streaming platform,
            including all mobile applications, OTT platforms, websites, and services operated
            by Vertyz LLC.
          </p>

          <p className="text-gray-700 mb-10">
            By accessing or using Vertyz, you agree to be legally bound by these Terms.
            If you do not agree, you may not use the Service.
          </p>

          {/* 1 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">1. DESCRIPTION OF SERVICE</h2>

            <p className="text-gray-700 mb-4">
              Vertyz operates a vertical-format streaming platform for short-form content,
              including micro-dramas, episodic series, and related digital media.
            </p>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Streaming video content</li>
              <li>User accounts and profiles</li>
              <li>Content uploads and creator tools</li>
              <li>Social engagement features</li>
              <li>Content discovery and recommendation systems</li>
            </ul>

            <p className="text-gray-700 mt-3">
              Vertyz reserves the right to modify or discontinue features at any time.
            </p>
          </section>

          {/* 2 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">2. USER ACCOUNTS</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Provide accurate information</li>
              <li>Maintain confidentiality of login credentials</li>
              <li>Accept responsibility for account activity</li>
            </ul>

            <p className="text-gray-700 mt-3">
              Vertyz may suspend or terminate accounts that violate these Terms.
            </p>
          </section>

          {/* 3 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">3. ELIGIBILITY</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Users must be at least 13 years old</li>
              <li>Users under 18 require parental consent</li>
            </ul>

            <p className="text-gray-700 mt-3">
              Vertyz complies with COPPA and does not knowingly collect data from children under 13.
            </p>
          </section>

          {/* 4 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">4. USER-GENERATED CONTENT</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Video content</li>
              <li>Comments</li>
              <li>Creator submissions</li>
              <li>Profile images</li>
              <li>Metadata</li>
            </ul>

            <p className="text-gray-700 mt-3">
              Users retain ownership but grant Vertyz a license to use their content.
            </p>
          </section>

          {/* 5 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">5. LICENSES GRANTED</h2>

            <p className="text-gray-700 mb-3">
              By submitting content, you grant Vertyz a worldwide, perpetual, irrevocable,
              royalty-free, transferable, sublicensable license to use your content.
            </p>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Stream content</li>
              <li>Promote the platform</li>
              <li>Optimize content</li>
              <li>Distribute for marketing</li>
            </ul>
          </section>

          {/* 6 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">6. PROHIBITED CONDUCT</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Uploading infringing content</li>
              <li>Violating intellectual property</li>
              <li>Harassment or abuse</li>
              <li>Malware or harmful code</li>
              <li>Scraping platform data</li>
              <li>Bypassing security</li>
            </ul>
          </section>

          {/* 7 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">7. INTELLECTUAL PROPERTY</h2>

            <p className="text-gray-700">
              All platform software, branding, logos, and technology belong exclusively to Vertyz LLC.
            </p>
          </section>

          {/* 8 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">8. AI TRAINING RESTRICTIONS</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>No scraping content</li>
              <li>No AI model training using platform data</li>
              <li>No ML dataset usage without consent</li>
            </ul>
          </section>

          {/* 9 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">9. CONTENT MODERATION</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Review content</li>
              <li>Remove content</li>
              <li>Restrict visibility</li>
              <li>Suspend users</li>
            </ul>
          </section>

          {/* 10 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">10. DISCLAIMER OF WARRANTIES</h2>

            <p className="text-gray-700">
              The service is provided “AS IS” without warranties of reliability, accuracy, or uptime.
            </p>
          </section>

          {/* 11 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">11. LIMITATION OF LIABILITY</h2>

            <p className="text-gray-700">
              Vertyz is not liable for indirect damages, loss of profits, or data loss.
              Liability is limited to $100 USD or the amount paid in the last 12 months.
            </p>
          </section>

          {/* 12 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">12. INDEMNIFICATION</h2>

            <p className="text-gray-700">
              Users agree to indemnify Vertyz against claims arising from content or violations.
            </p>
          </section>

          {/* 13 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">13. ARBITRATION</h2>

            <p className="text-gray-700">
              Disputes will be resolved via binding arbitration in Georgia, USA.
              Class actions are waived.
            </p>
          </section>

          {/* 14 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">14. TERMINATION</h2>

            <p className="text-gray-700">
              Accounts may be suspended or terminated for violations or harmful activity.
            </p>
          </section>

          {/* 15 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">15. GOVERNING LAW</h2>

            <p className="text-gray-700">
              These Terms are governed by the laws of Georgia, United States.
            </p>
          </section>

          {/* 16 */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-4">16. CONTACT</h2>

            <p className="text-gray-700">
              <strong>Vertyz LLC</strong><br />
              Legal Department <br />
              Email: privacy@vertyz.com
            </p>
          </section>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default TermsAndConditions;