import Footer from "../components/Footer";
import NavBar from "../components/NavBar";

const PrivacyPolicy = () => {
  return (
    <>
      <header className="mb-5">
        <NavBar />
      </header>

      <div className="bg-white min-h-screen py-12 px-4 md:px-20">
        <div className="max-w-5xl mx-auto">

          <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>

          <p className="text-gray-600 mb-6">
            <strong>Vertyz LLC</strong><br />
            Effective Date: 04/01/2026 <br />
            Last Updated: 03/25/2026
          </p>

          <p className="text-gray-700 mb-6">
            Vertyz LLC ("Vertyz," "Company," "we," "our," or "us") respects the
            privacy of our users and is committed to protecting personal
            information collected through our vertical streaming platform,
            including the Vertyz mobile application, websites, OTT applications,
            and related services (collectively, the "Service").
          </p>

          <p className="text-gray-700 mb-6">
            This Privacy Policy explains how we collect, use, disclose, and
            safeguard your information when you access or use the Service.
          </p>

          <p className="text-gray-700 mb-10">
            By accessing or using Vertyz, you acknowledge that you have read and
            understand this Privacy Policy.
          </p>

          {/* 1 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">1. INFORMATION WE COLLECT</h2>
            <p className="text-gray-700 mb-6">
              We may collect the following categories of information from users of the Service.
            </p>

            <h3 className="text-xl font-medium mb-2">
              A. Personal Information Provided by Users
            </h3>

            <p className="text-gray-700 mb-3">
              When you create an account or interact with our platform, we may collect
              personal information including:
            </p>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Full name</li>
              <li>Email address</li>
              <li>Username or profile information</li>
              <li>Password (encrypted)</li>
              <li>Phone number (optional)</li>
              <li>Billing information (if applicable)</li>
              <li>User-generated content (comments, uploads, messages)</li>
            </ul>

            <p className="text-gray-700 mt-3">
              Payment information is typically processed by third-party payment processors,
              and Vertyz does not store full credit card numbers.
            </p>
          </section>

          {/* B */}
          <section className="mb-10">
            <h3 className="text-xl font-medium mb-3">
              B. Automatically Collected Information
            </h3>

            <p className="text-gray-700 mb-3">
              When you access the Service, we may automatically collect certain technical data.
            </p>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>IP address</li>
              <li>Device identifiers</li>
              <li>Operating system and device type</li>
              <li>Browser type</li>
              <li>App usage statistics</li>
              <li>Viewing activity and watch history</li>
              <li>Time spent viewing content</li>
              <li>Referral URLs</li>
              <li>Log files and crash reports</li>
            </ul>

            <p className="text-gray-700 mt-3">
              This information helps us maintain system performance and improve user experience.
            </p>
          </section>

          {/* C */}
          <section className="mb-10">
            <h3 className="text-xl font-medium mb-2">C. Location Information</h3>

            <p className="text-gray-700 mb-2">
              Vertyz may collect approximate geolocation data derived from:
            </p>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>IP address</li>
              <li>Device settings</li>
              <li>Network signals</li>
            </ul>

            <p className="text-gray-700 mt-3">
              This data may be used to comply with geographic licensing restrictions,
              personalize content recommendations, and improve advertising relevance.
            </p>

            <p className="text-gray-700 mt-3">
              Vertyz does not collect precise GPS location without explicit user permission.
            </p>
          </section>

          {/* D */}
          <section className="mb-10">
            <h3 className="text-xl font-medium mb-2">
              D. Cookies and Tracking Technologies
            </h3>

            <p className="text-gray-700 mb-3">
              Vertyz uses cookies, SDKs, and similar technologies to enhance user
              experience and analyze platform performance.
            </p>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Session cookies</li>
              <li>Persistent cookies</li>
              <li>Analytics tags</li>
              <li>Advertising identifiers</li>
              <li>Device fingerprinting technologies</li>
            </ul>

            <p className="text-gray-700 mt-3">
              Users may manage cookie preferences through browser or device settings.
            </p>
          </section>

          {/* 2 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">
              2. HOW WE USE YOUR INFORMATION
            </h2>

            <h3 className="font-medium mb-2">A. Providing the Service</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Create and manage user accounts</li>
              <li>Deliver video streaming content</li>
              <li>Enable platform features</li>
            </ul>

            <h3 className="font-medium mb-2">B. Personalization</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Recommend content based on viewing behavior</li>
              <li>Customize user interface</li>
              <li>Improve content discovery</li>
            </ul>

            <h3 className="font-medium mb-2">C. Communications</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Send account notifications</li>
              <li>Customer support communications</li>
              <li>Security alerts</li>
              <li>Platform updates</li>
            </ul>

            <h3 className="font-medium mb-2">D. Analytics and Platform Improvement</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Monitor performance</li>
              <li>Analyze viewing trends</li>
              <li>Improve recommendation algorithms</li>
            </ul>

            <h3 className="font-medium mb-2">E. Marketing and Promotions</h3>
            <ul className="list-disc pl-6 text-gray-700">
              <li>Inform users about new content</li>
              <li>Provide promotional offers</li>
              <li>Audience engagement campaigns</li>
            </ul>
          </section>

          {/* 3 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">
              3. DISCLOSURE OF INFORMATION TO THIRD PARTIES
            </h2>

            <p className="text-gray-700 mb-4">
              Vertyz does not sell personal information but may share information with
              trusted partners and service providers.
            </p>

            <h3 className="font-medium mb-2">A. Service Providers</h3>
            <ul className="list-disc pl-6 text-gray-700 mb-4">
              <li>Cloud hosting providers</li>
              <li>Video streaming infrastructure providers</li>
              <li>Analytics platforms</li>
              <li>Customer support platforms</li>
              <li>Email communication providers</li>
              <li>Payment processors</li>
            </ul>

            <h3 className="font-medium mb-2">B. Analytics and Marketing Tools</h3>
            <p className="text-gray-700 mb-4">
              Vertyz may use third-party analytics and advertising measurement tools.
            </p>

            <h3 className="font-medium mb-2">C. Legal Requirements</h3>
            <ul className="list-disc pl-6 text-gray-700">
              <li>Court orders</li>
              <li>Subpoenas</li>
              <li>Government investigations</li>
              <li>Legal disputes</li>
            </ul>
          </section>

          {/* 4 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">4. DATA RETENTION</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Account information retained while account remains active</li>
              <li>Usage data retained for analytics and system integrity</li>
              <li>Customer support records retained for dispute resolution</li>
            </ul>

            <p className="text-gray-700 mt-3">
              When personal information is no longer necessary, Vertyz will securely delete
              or anonymize the data.
            </p>
          </section>

          {/* 5 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">
              5. USER RIGHTS AND DATA CONTROL
            </h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Access personal data</li>
              <li>Correction of inaccurate information</li>
              <li>Deletion requests</li>
              <li>Data portability</li>
              <li>Opt-out of marketing</li>
            </ul>

            <p className="text-gray-700 mt-3">
              Requests may be submitted to: privacy@vertyz.com
            </p>
          </section>

          {/* 6 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">6. CHILDREN'S PRIVACY</h2>

            <p className="text-gray-700">
              Vertyz is not intended for children under 13 years of age and we do not
              knowingly collect personal information from children under 13.
            </p>
          </section>

          {/* 7 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">7. DATA SECURITY</h2>

            <ul className="list-disc pl-6 text-gray-700 space-y-1">
              <li>Encryption of sensitive data</li>
              <li>Secure authentication protocols</li>
              <li>Access control restrictions</li>
              <li>Monitoring for unauthorized activity</li>
            </ul>
          </section>

          {/* 8 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">8. INTERNATIONAL USERS</h2>

            <p className="text-gray-700">
              Vertyz operates from the United States and user data may be processed
              in jurisdictions where our service providers operate.
            </p>
          </section>

          {/* 9 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">
              9. CALIFORNIA PRIVACY RIGHTS (CCPA / CPRA)
            </h2>

            <ul className="list-disc pl-6 text-gray-700">
              <li>Right to know what personal information is collected</li>
              <li>Right to request deletion</li>
              <li>Right to correct inaccurate information</li>
              <li>Right to opt out of data sharing</li>
            </ul>
          </section>

          {/* 10 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">10. DO NOT TRACK SIGNALS</h2>
            <p className="text-gray-700">
              Vertyz currently does not respond to automated Do Not Track signals.
            </p>
          </section>

          {/* 11 */}
          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-4">
              11. CHANGES TO THIS PRIVACY POLICY
            </h2>

            <p className="text-gray-700">
              Vertyz reserves the right to modify this Privacy Policy at any time.
              Continued use of the Service after updates constitutes acceptance
              of the revised policy.
            </p>
          </section>

          {/* 12 */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold mb-4">12. CONTACT INFORMATION</h2>

            <p className="text-gray-700">
              If you have questions about this Privacy Policy, please contact:
            </p>

            <p className="text-gray-700 mt-2">
              <strong>Vertyz LLC</strong><br />
              Email: privacy@vertyz.com
            </p>
          </section>

        </div>
      </div>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;

