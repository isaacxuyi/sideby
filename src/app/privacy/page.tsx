import type { Metadata } from "next";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import styles from "../legal.module.css";

export const metadata: Metadata = {
  title: "Privacy Policy — sideby",
  description:
    "How Sideby collects, uses, shares and protects your information.",
};

export default function PrivacyPage() {
  return (
    <div className="pageShell">
      <Nav />

      <main className={styles.container}>
        <h1>Privacy Policy</h1>
        <div className={styles.updated}>
          Last Updated: November 15, 2026 &nbsp;·&nbsp; Effective Date: November 10, 2026
        </div>

        <p>
          At Sideby, we are committed to protecting your privacy. This Privacy
          Policy explains how we collect, use, disclose, and safeguard your
          information when you use the Sideby mobile application and platform.
          This policy operates in strict tandem with our Master Terms of
          Service and Community Standards.
        </p>

        <h2>1. Information We Collect</h2>

        <ul>
          <li>
            <strong>Profile &amp; Identity Data:</strong> Name, email
            address, phone number (used to verify your sign-in), profile
            photo, and authentication details (we use secure hashing and
            never store or request plain-text passwords). If you sign in with
            Google or Apple, we receive your name, email address, and profile
            photo from that account. Photos you choose to upload (from your
            camera or gallery) are stored as part of your profile or posts.
          </li>
          <li>
            <strong>Credits &amp; Purchase Data:</strong> We record your
            purchases of Sideby Credits and how you spend them on Sideby fees
            (creating or joining a split, boosts, pool fees). Purchases are
            processed by Google Play or the Apple App Store, and Sideby does
            not receive your card or bank details. Sideby does not process
            payments between members; members settle costs with each other
            outside the app.
          </li>
          <li>
            <strong>Location Data:</strong> With your permission, we access
            your device&rsquo;s precise (GPS-level) location while you use the
            app, to work out your district and match you with nearby
            activities. Other members see only a broad district-level zone
            (e.g., Kubwa, Lugbe), never a precise location. We do not collect
            your location while the app is closed or running in the
            background. We store only your district to send you nearby
            alerts, and we discard your exact coordinates once your district
            has been worked out. You can turn off location permission in your
            device settings at any time. If you decline, you can choose your
            district manually in the app and you will still receive nearby
            alerts for that district. We store the district you choose in the
            same way as one worked out from your location. Nearby alerts are
            sent as push notifications, so you also need to allow
            notifications on your device.
          </li>
          <li>
            <strong>Content &amp; Communications:</strong> Your posts, splits,
            chat messages, voice notes you record and send in chat (we ask for
            microphone permission only when you record one), match history,
            and platform interaction metadata. Voice notes are stored in a
            private storage bucket and can be played only by the members of
            that chat. They are not end-to-end encrypted. Sideby staff with
            authorised access can open them to review a reported chat.
          </li>
          <li>
            <strong>Device, Notification &amp; Usage Data:</strong> Device and
            app identifiers and push notification tokens, used to deliver
            notifications through Firebase Cloud Messaging, and app usage
            analytics (such as screens viewed and features used) collected
            through Firebase Analytics to understand and improve Sideby.
          </li>
        </ul>

        <h2>2. How We Use Your Information</h2>

        <ul>
          <li>
            <strong>Service Delivery:</strong> To connect you with nearby
            users, facilitate cost-splitting matches, and manage your Sideby
            Balance and fee purchases.
          </li>
          <li>
            <strong>Automated Trust Metrics:</strong> We analyze platform
            activity, match completion rates, and peer feedback to generate
            algorithmic composite trust scores.
          </li>
          <li>
            <strong>Trust, Safety &amp; Investigations:</strong> As outlined
            in our Terms of Service, we review account activity, metadata,
            and stored communications to investigate reports of severe
            cyberbullying, safety threats, phishing, deepfakes, or financial
            fraud. We do this to ensure community safety without requesting
            user credentials.
          </li>
          <li>
            <strong>Legal Compliance:</strong> To comply with applicable
            laws, respond to legal requests, and protect the rights of Sideby
            and our users.
          </li>
          <li>
            <strong>Moderation &amp; Safety:</strong> We use automated tools,
            including AI-based moderation services, and human review to
            detect content and behavior that violate our Community Standards.
          </li>
        </ul>

        <h2>3. How We Share Your Information</h2>

        <ul>
          <li>
            <strong>With Other Users:</strong> Once a split request is
            mutually accepted, we share your basic profile, trust score, and
            open a private chat room. Your precise location is never shared.
          </li>
          <li>
            <strong>Third-Party Service Providers:</strong> We share
            necessary data with vendors that help us run Sideby: Google Play
            and the Apple App Store (billing), Google Sign-In and Firebase
            (sign-in, push notifications, and analytics), Apple (Sign in with
            Apple, where available), Supabase (hosting and database), and
            OpenAI (automated content moderation; text you post may be sent to
            this service for safety screening, and we ask for your explicit
            permission when you create your account). These providers process
            data only to provide their services to us and are bound by data
            processing agreements.
          </li>
          <li>
            <strong>Law Enforcement &amp; Safety Bodies:</strong> In cases
            involving immediate threats to physical safety, human
            exploitation, or child endangerment, we will share data with
            relevant local authorities (e.g., Nigeria Police Force, NAPTIP)
            and international bodies (e.g., NCMEC), as mandated by our
            Community Standards.
          </li>
        </ul>

        <h2>4. Data Security &amp; Retention</h2>

        <p>
          Sideby implements industry-standard administrative, technical, and
          physical security measures to protect your personal information. We
          keep your data only as long as needed for the purposes described in
          this Policy.
        </p>

        <p>
          <strong>When you delete your account:</strong> We remove your
          profile, posts, splits, messages, voice notes you sent, and location
          data from our live systems immediately. Posts you delete earlier are
          hidden from other members at once and permanently deleted after 30
          days. Your side of conversations with other members is deleted; the
          other member&rsquo;s copy of the conversation is kept with your name
          removed. Copies in our backups are cleared within 30 days.
        </p>

        <p>
          <strong>What we keep after deletion:</strong> We keep a limited set
          of records where the law requires it or where it is needed to
          protect safety, and only for the periods listed:
        </p>

        <ul>
          <li>
            Traffic data and subscriber information (such as your account
            identity details and login or connection logs, but not the content
            of your messages): 2 years, as required by Nigerian cybercrime
            law.
          </li>
          <li>
            Credit purchase, order, and refund records: 6 years, for tax and
            accounting law and to process refunds.
          </li>
          <li>
            Fraud, ban, and abuse records, including a protected identifier
            used to stop banned accounts from returning: 2 years after your
            account is closed.
          </li>
          <li>Security incident and data breach records: 2 years.</li>
          <li>
            Child safety reports and related evidence: for as long as the law
            requires.
          </li>
          <li>
            Records connected to an open report, investigation, or legal
            request: until it is resolved.
          </li>
        </ul>

        <p>
          Retained records are used only for these purposes, are
          access-restricted, and are deleted when their period ends.
        </p>

        <p>
          <strong>International Transfers:</strong> Sideby is based in
          Nigeria, but some of our service providers, including cloud hosting,
          notification, and moderation services, process data on servers
          outside Nigeria. Where we transfer personal data outside Nigeria, we
          do so only to providers that apply appropriate safeguards and in
          line with applicable data protection law.
        </p>

        <h2>5. Global Privacy Rights &amp; Jurisdictional Protections</h2>

        <p>
          Depending on your region, you possess specific rights regarding your
          personal data:
        </p>

        <ul>
          <li>
            <strong>Nigerian Users (NDPA):</strong> You have the right to
            access, rectify, or erase your personal data, restrict processing,
            and object to data use under the Nigeria Data Protection Act 2023
            and related regulations.
          </li>
          <li>
            <strong>EU &amp; UK Users (GDPR):</strong> You have the right to
            data portability, the &quot;Right to be Forgotten,&quot; and the
            right to lodge a complaint with a supervisory authority. Sideby
            does not process EU/UK data for automated decision-making that
            produces legal effects without human oversight.
          </li>
          <li>
            <strong>US Users (CCPA/CPRA &amp; State Laws):</strong> You have
            the right to request disclosure of data collection practices,
            request deletion, and opt-out of the &quot;sale&quot; or
            &quot;sharing&quot; of personal data. Sideby does not sell your
            personal data to third-party data brokers.
          </li>
        </ul>

        <h2>6. Children&rsquo;s Privacy</h2>

        <p>
          Sideby is strictly intended for individuals 18 years of age or
          older. We do not knowingly collect personal data from anyone under
          18. If we become aware that we have collected data from a minor, we
          will immediately delete that account and data, and report
          exploitation matters to relevant bodies (e.g., NCMEC) as required.
        </p>

        <h2>7. Third-Party Links &amp; External Scams</h2>

        <p>
          In accordance with our Community Standards on anti-phishing, Sideby
          is not responsible for the privacy practices of external websites.
          If you click a malicious link or fake payment page shared by another
          user, your data falls outside Sideby&rsquo;s protection. We actively
          ban accounts that share such links.
        </p>

        <h2>8. Changes to This Privacy Policy</h2>

        <p>
          We may update this Privacy Policy from time to time. We will notify
          you of any material changes by updating the &quot;Last Updated&quot;
          date and providing an in-app notification. Continued use of Sideby
          after changes implies acceptance.
        </p>

        <h2>9. Account Deletion &amp; Data Requests</h2>

        <p>
          You can delete your account and associated data in the app at
          Settings &gt; Security &amp; Privacy &gt; Delete Account. You can
          also request deletion without the app at{" "}
          <Link href="/delete-account">sideby.org/delete-account</Link> or by
          emailing privacy@sideby.org. Section 4 explains what we keep after
          deletion and for how long.
        </p>

        <h2>10. Contact Us</h2>

        <p>
          Sideby is provided by Sideby Digital Innovation Limited, a company
          registered in Nigeria.
        </p>

        <div className={styles.contactBlock}>
          <p>Privacy and data protection requests: privacy@sideby.org</p>
          <p>Questions about the app: support@sideby.org</p>
          <p>Child safety reports: childsafety@sideby.org</p>
        </div>
      </main>

      <Footer />
    </div>
  );
}