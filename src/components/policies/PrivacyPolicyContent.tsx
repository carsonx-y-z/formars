import {
  PolicyList,
  PolicySection,
  PolicySubsection,
  PolicyToc,
  PolicyWarning,
} from "@/components/layout/PolicyLayout";

const tocItems = [
  { id: "information-collected", label: "The Information We Collect and the Sources of Such Information" },
  { id: "cookie-notice", label: "Cookie Notice" },
  { id: "how-we-use", label: "How We Use Your Information" },
  { id: "analytics-advertising", label: "Online Analytics and Advertising" },
  { id: "sharing", label: "How We Share and Disclose Your Information" },
  { id: "marketing-choices", label: "Your Marketing Choices" },
  { id: "protection", label: "How We Protect Your Information" },
  { id: "retention", label: "Retention of Your Information" },
  { id: "arbitration", label: "Arbitration Agreement and Class Action Waiver" },
  { id: "revisions", label: "Revisions to Our Privacy Policy" },
  { id: "contact", label: "Contacting Us" },
];

export function PrivacyPolicyContent() {
  return (
    <>
      <p>
        This Privacy Policy (&quot;Privacy Policy&quot;) describes the data
        collection and protection practices of ForMars LLC (&quot;ForMars,&quot;
        &quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). This Privacy Policy
        is incorporated into our Terms of Service. All capitalized terms used in
        this Privacy Policy but not defined herein have the meanings assigned to
        them in the Terms of Service.
      </p>

      <PolicyWarning>
        <p>
          PLEASE READ THIS PRIVACY POLICY CAREFULLY TO UNDERSTAND HOW WE HANDLE
          YOUR INFORMATION. IF YOU DO NOT AGREE TO THIS PRIVACY POLICY, DO NOT
          USE THE SERVICES. BY AGREEING TO THIS PRIVACY POLICY, YOU AGREE TO OUR
          TERMS OF SERVICE, WHICH CONTAINS AN ARBITRATION CLAUSE AND A CLASS
          ACTION WAIVER THAT AFFECTS YOUR RIGHTS. IT REQUIRES THAT DISPUTES BE
          RESOLVED INDIVIDUALLY IN BINDING ARBITRATION OR SMALL CLAIMS COURT.
          DISPUTES IN ARBITRATION AND SMALL CLAIMS COURT ARE RESOLVED WITHOUT A
          JURY TRIAL AND WITH LESS DISCOVERY AND LESS APPELLATE REVIEW THAN IN
          COURT.
        </p>
      </PolicyWarning>

      <p>
        This Privacy Policy applies to any information we collect or maintain
        about you, including (i) personal information that you provide to us;
        and (ii) information collected through your use of ForMars and its
        Services. This Privacy Policy also explains the use of cookies and
        similar technologies by ForMars.
      </p>

      <p>
        Your access to and use of the Services constitutes acceptance of our
        Terms of Service, this Privacy Policy, and to our collection, use and
        disclosure of your information as outlined below.
      </p>

      <PolicyToc items={tocItems} />

      <PolicySection
        id="information-collected"
        title="The Information We Collect and the Sources of Such Information"
      >
        <p>
          We obtain information about you through the means discussed below when
          you use the Services. Please note that we need certain types of
          information so that we can provide the Services to you. If you do not
          provide us with such information or ask us to delete such information,
          you may no longer be able to access or use part or all of our Services.
        </p>

        <PolicySubsection title="Information You Provide to Us">
          <p>
            We collect a variety of information that you provide directly to us.
            For example, we collect information from you through:
          </p>
          <PolicyList
            items={[
              "Account and product registration and administration of your account.",
              "Processing your orders and requests for treatment.",
              "Questions, communications, or feedback you submit to us via forms or email.",
              "Your participation in research, surveys, contests, and sweepstakes.",
              "Requests for customer support and technical assistance, including through online chat functionalities.",
              "Uploads or posts to the Services.",
              "Employment applications you submit.",
            ]}
          />
          <p>
            The specific types of information we collect will depend upon the
            Services you use, how you use the Services, and the information you
            choose to provide. The types of data we collect directly from you
            includes:
          </p>
          <PolicyList
            items={[
              "Name, address, telephone number, date of birth, and email address.",
              "Information about your medical conditions, treatment options, physician referrals, lifestyle and personal preferences, prescriptions, medical photos, and lab results or other related health information, such as your physical and emotional characteristics.",
              "Log-in credentials, if you create an account.",
              "Billing and financial information, such as shipping address, credit or debit card number, verification number, and expiration date, collected by our payment processors on our behalf.",
              "Identity verification information (e.g. driver's license or other government-issued ID card or number), and your signature (if required for notarization purposes).",
              "Information about purchases or other transactions with us.",
              "Information about your customer service and maintenance interactions with us.",
              "Demographic information such as your gender, race/ethnicity, and age, marital status and number of children, and similar information that may be required in connection with the Services.",
              "Information about others, such as if you share a family or friend's email address or contact information to allow access to your information or name them as an emergency contact.",
              "User-generated content you post in public online forums on our Services or share with other users.",
              "Your location.",
              "Any other information you choose to directly provide to us in connection with your use of the Services.",
            ]}
          />
        </PolicySubsection>

        <PolicySubsection title="Information We Collect Through Automated Means">
          <p>
            We collect certain information about your use of the Services and the
            devices you use to access the Services, as described in this Section.
            As discussed further below, we and our service providers (which are
            third party companies that work on our behalf), may use a variety of
            technologies, including cookies, SDKs, pixels, and similar tools, to
            assist in collecting this information.
          </p>
          <p>
            <strong>Our Websites:</strong> When you use our Websites, we collect
            and analyze information such as your IP address, browser types,
            browser language, operating system, the state or country from which
            you accessed the Services, software and hardware attributes
            (including device IDs) referring and exit pages and URLs, platform
            type, the number of clicks, files you download, domain names, landing
            pages, pages viewed and the order of those pages, the amount of time
            spent on particular pages, the terms you use in searches on our
            sites, the date and time you used the Services, your time zone, error
            logs, and other similar information.
          </p>
          <p>
            <strong>Location Information:</strong> When you use the Services, we
            and our service providers may automatically collect general location
            information (e.g., IP address, mobile device&apos;s GPS signal,
            information about nearby WiFi access points and cell towers,
            city/state and or postal code associated with an IP address) from
            your computer or mobile device. This information allows us to enable
            access to content that varies based on a user&apos;s general location
            (e.g., to provide you with accurate sales tax information and to
            deliver content customized to your location). We will ask your
            permission before collecting your precise GPS location information. In
            such instances, we will use your precise geo-location information to
            provide customized services, content, promotional offers and other
            information that may be of interest to you. If you no longer wish for
            us and our service providers to collect and use GPS location
            information, you may disable the location features on your device.
            Please see your device manufacturer settings.
          </p>
          <p>
            <strong>Our Use of Cookies and Similar Online Tools:</strong> To
            collect the information discussed in this Section, and with your
            consent, we and our service providers use web server logs, cookies,
            tags, SDKs, tracking pixels, and other similar tracking technologies.
            We use these technologies to offer you a more tailored experience.
            As used above, the following terms mean:
          </p>
          <PolicyList
            items={[
              "A \"web server log\" is a file where website activity is stored.",
              "A \"cookie\" is a small text file that is placed on your computer or mobile device when you visit a site, that enables us to: (i) recognize your computer/device; (ii) store your preferences and settings; (iii) understand the parts of the Services you have visited and used; (iv), enhance your user experience by delivering and measuring the effectiveness of content and advertising tailored to your interests; (v) perform searches and analytics; and (vi) assist with security and administrative functions.",
              "An \"SDK\" is a set of tools and/or code that we embed in our applications and software to allow third parties to collect information about how users interact with the Services.",
              "\"Tracking pixels\" (sometimes referred to as web beacons or clear GIFs) are tiny electronic tags with a unique identifier embedded in websites, online ads and/or email that are designed to: (1) collect usage information like ad impressions or clicks and email open rates; (2) measure popularity of the Services and associated advertising; and (3) access user cookies.",
            ]}
          />
          <p>
            As we adopt additional technologies, we may also gather information
            through other methods.
          </p>
          <p>
            When you first access the ForMars Services, you will be prompted to
            accept, deny or modify your cookie choices through our Cookie
            Consent. You may update your preferences at any time by clicking
            &quot;Your Privacy Choices&quot; at the bottom of the site. Please
            also refer to our Cookie Notice (below) for more information on
            cookies.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Information We Collect From Social Media and Other Content Platforms">
          <p>
            When you &quot;like&quot; or &quot;follow&quot; us on Facebook,
            Instagram, Twitter, or other social media platforms, we may collect
            some information from you including your name, email address, and any
            comments or content you post relevant to us. We also collect your
            information if you sign up for one of our promotions or submit
            information to us through social media platforms.
          </p>
          <p>
            If you access the Services through a third-party connection or log-in
            (e.g., through a social network or third-party authentication tool),
            you may allow us to have access to and store certain information from
            such third parties depending on your settings on such services. If you
            do not wish to have this information shared, do not use these
            connections to access the Services. For a description of how these
            third parties handle your information, please refer to their privacy
            policies and terms of use, which may permit you to modify your privacy
            settings.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Information We Receive From Other Sources">
          <p>
            We work closely with third parties (including, for example, third
            party service providers, such as physicians, medical professionals,
            and pharmacies to provide you with the Services, as well as with
            advertising networks, analytics providers, marketing partners, and
            search information providers). Such third parties will sometimes
            provide us with additional information about you.
          </p>
        </PolicySubsection>
      </PolicySection>

      <PolicySection id="cookie-notice" title="Cookie Notice">
        <p>
          We use cookies to collect information about your browsing activities
          over time and across different web Services following your use of our
          Services. They allow us to recognize and count the number of users, to
          see how users move around the Services when they are using it and
          assess our internal performance and functionality needs. This helps us
          to improve the services we provide to you and the way the Services
          works. You can find more information about cookies and how to manage
          them at{" "}
          <a
            href="http://www.allaboutcookies.org/"
            className="text-primary underline underline-offset-4"
            target="_blank"
            rel="noopener noreferrer"
          >
            http://www.allaboutcookies.org/
          </a>
          .
        </p>
        <p>
          In addition to cookies that are &quot;strictly necessary&quot; which are
          required for the proper operation of our Services, we may use the
          following cookies:
        </p>
        <PolicySubsection title="Functionality cookies">
          <p>
            These cookies record information about choices you have made and allow
            us to tailor our Services to you. These cookies mean that when you
            continue to use or come back to our Services, we can provide you with
            our Services as you have asked for them to be provided. These
            functionality cookies allow us to: (i) save your location preference
            if you have set your location on your homepage; (ii) remember settings
            you have applied, such as layout, text size, preferences, and colors;
            (iii) show you when you are logged in; and (iv) store accessibility
            options.
          </p>
        </PolicySubsection>
        <PolicySubsection title="Performance and Analytics cookies">
          <p>
            These cookies help us analyze how our Services are accessed, used, or
            are performing to provide you with a better user experience and to
            maintain, operate and continually improve our Services. They allow us
            to count visitors and traffic to our Services. All information
            collected from analytic cookies is aggregated so it is not
            identifiable. These performance and analytics cookies allow us to:
            (i) better understand our Services visitors so that we can improve
            how we present our content; (ii) test different design ideas for
            pages, such as our homepage; (iii) collect information about visitors
            of our Services such as where they are located and what browsers they
            are using; (iv) determine the number of unique users of our Services;
            (v) improve our Services by measuring any errors that occur; and (vi)
            conduct research and diagnostics to improve product offerings.
          </p>
        </PolicySubsection>
        <PolicySubsection title="Marketing cookies">
          <p>
            We may use Google pixels and Microsoft Bing and Meta marketing cookies
            to help in our marketing efforts.
          </p>
        </PolicySubsection>
        <p>
          Alternatively, you can change your preferences by changing the settings
          in your browser. Most browsers will allow you to choose the level of
          privacy settings you want. This lets you control your cookie settings
          so that you can:
        </p>
        <PolicyList
          items={[
            "See what cookies or other locally stored data you have got and delete them on an individual basis;",
            "Block third party cookies or similar technology;",
            "Block cookies or similar technology from websites;",
            "Block all cookies or similar technologies from being set; or",
            "Delete all cookies or similar technologies when you close your browser.",
          ]}
        />
      </PolicySection>

      <PolicySection id="how-we-use" title="How We Use Your Information">
        <p>
          In connection with providing you with the Services, unless you opt out
          through our Cookie Consent, we may use your information for our business
          purposes to:
        </p>
        <PolicyList
          items={[
            "Carry out, improve, and manage the Services and, as applicable, facilitate the provision of health care services to you by physicians or other health care providers and ensure that the physicians or health care providers have the services and support necessary for health care operations.",
            "Engage in internal research to understand the effectiveness of our Services, improve our Services, and better understand our user base. If we publish or provide the results of this research to others, such research will be presented in a de-identified and aggregate form such that individual users cannot be identified.",
            "Communicate with you about the Services, your use of the Services, or your inquiries related to the Services and send you communications on behalf of physicians, pharmacies, or other health care providers using the Services to meet your needs.",
            "Communicate with you (according to applicable legal requirements) by email, postal mail, or phone about surveys, promotions, special events or our products and Services and those of our subsidiaries, affiliates, and parent companies and any of their related businesses and those of our third-party partners.",
            "Provide you with technical support and customer service, and troubleshoot any technical issues or errors.",
            "Verify your identity and administer your account, including processing your payments, fulfilling your orders, and verifying the authenticity of your government-issued identification photo.",
            "Ensure that content from our Services is presented in the most effective manner for you and for your computer or device, allow you to participate in interactive features of our Services (when you choose to do so), and as part of our efforts to keep our Services safe and secure.",
            "Provide you with more relevant advertisements and personalized content, and measure or understand the effectiveness of advertising and content we serve to you and others, and to deliver and customize relevant advertising and content to you.",
            "Help us better understand your interests and needs, such as by engaging in analysis and research regarding use of the Services.",
            "Comply in good faith with any procedures, laws, and regulations which apply to us where it is necessary for our legitimate interests or the legitimate interests of others, including to prevent potentially prohibited or illegal activities.",
            "Establish, exercise, or defend our legal rights where it is necessary for our legitimate interests or the legitimate interests of others, such as protecting against malicious, fraudulent, or illegal activity.",
            "For any other purposes disclosed to you at the time we collect your information or under your consent.",
          ]}
        />
        <p>
          Any health information we collect about you may also be subject to
          additional protections under your state&apos;s laws. We will only use,
          process and disclose that information, and will instruct any third-party
          who process that information on our behalf to use health data, according
          to applicable laws and regulations in your state of residence.
        </p>

        <PolicySubsection title="Combined Information">
          <p>
            For the purposes discussed in this Privacy Policy, we may combine the
            information that we collect through the Services with information that
            we receive from other sources, both online and offline, and use and
            share such combined information according to this Privacy Policy and
            your consent where required by applicable law.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Aggregate/De-Identified Data">
          <p>
            We may aggregate and/or de-identify any information collected through
            the Services so that such information can no longer be linked to you or
            your device (&quot;Aggregate/De-Identified Information&quot;). We may
            use Aggregate/De-Identified Information for any purpose, including for
            research and marketing purposes, and may also share such data with any
            third parties, including advertisers, promotional partners, and
            sponsors.
          </p>
        </PolicySubsection>
      </PolicySection>

      <PolicySection id="analytics-advertising" title="Online Analytics and Advertising">
        <PolicySubsection title="Online Analytics">
          <p>
            We may use third-party web analytics services (such as those of Google
            Analytics, including Google Signals, Google User-ID, and other Google
            Analytics features, and MixPanel) on our Services to collect and
            analyze usage information through cookies and similar tools; engage in
            auditing, research, or reporting; assist with fraud prevention; try to
            locate the same unique users across multiple browsers or devices to
            better tailor services and features; and provide certain features to
            you. If you have a Google account with personalized advertising
            enabled, through Google Signals, Google will also be able to gather for
            us analytics and engagement information from across the various
            devices you use to access the Services. To prevent Google from using
            your information for analytics (including cross-device tracking for
            personalization purposes), you may install the Google Analytics
            Opt-out Browser Add-on. And to opt out of Google Signals, please open
            your &quot;Settings&quot; app, locate and tap &quot;Google,&quot;
            select &quot;Ads,&quot; and turn ON &quot;Opt out of Ads
            Personalization.&quot; You may also be able to disable cross-device
            tracking through your Android or Apple device-based settings.
          </p>
          <p>
            If you receive email from us, we may use certain analytics tools, such
            as clear GIFs to capture data such as when you open our message or
            click on any links or banners our email contains. This data allows us
            to gauge the effectiveness of our communications and marketing
            campaigns.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Online Advertising">
          <p>
            The Services may integrate third-party advertising technologies (e.g.,
            ad networks and ad servers such as Facebook, Google Ad Words, TikTok,
            Criteo and others) that use cookies, pixels, and other technologies to
            deliver relevant content and advertising for ForMars products on the
            Services, as well as on other websites you visit and other applications
            you use. The ads may be based on various factors such as the content of
            the page you are visiting, information you enter such as your searches,
            demographic data, and other information we collect from you. These ads
            may be based on your current activity or your activity over time and
            across other websites and online services. If you do not wish to
            receive targeted advertising, please update your settings via the
            Cookie Consent.
          </p>
          <p>
            We sometimes provide our customer information (such as email addresses)
            to service providers, who may &quot;match&quot; this information in
            de-identified form to cookies (or mobile ad identifiers) and other
            proprietary IDs, to provide you with more relevant ads when you visit
            other websites and mobile applications. We may also share customer
            information such as your email address with third-party advertising
            networks that use such information to better target advertising to you
            regarding ForMars products and services, as well as other products and
            services, as you browse the internet.
          </p>
          <p>
            We neither have access to, nor does this Privacy Policy govern, the use
            of cookies or other tracking technologies that may be placed on your
            device you use to access the Services by non-affiliated third party
            advertising network services. To opt out of Google Analytics for display
            advertising or customize Google display network ads, visit the Google
            Ads Settings page. You may also update your advertising preferences
            with Facebook, TikTok, or other social media platforms by visiting
            those webpages and changing your advertising preferences. We do not
            control these opt-out links, whether these opt-out links change over
            time, or whether any particular company chooses to participate in the
            industry opt-out programs listed above. We are not responsible for any
            choices you make using these mechanisms or the continued availability
            or accuracy of these mechanisms.
          </p>
          <p>
            Please note that if you exercise the opt out choices above or through
            the Cookie Consent, you will still see advertising when you use the
            Services, but it will not be tailored to you based on your online
            behavior over time.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Mobile Advertising">
          <p>
            When using third party mobile applications, you may also receive
            tailored in-application advertisements. We may use third-party service
            providers to deliver advertisements on mobile applications or for mobile
            application analytics. Each operating system, iOS for Apple phones,
            Android for Android devices, and Windows for Microsoft devices provides
            its own instructions on how to prevent the delivery of tailored
            in-application advertisements. We do not control how the applicable
            platform operator allows you to control receiving personalized
            in-application advertisements; thus, you should contact the platform
            provider for further details on opting out of tailored in-application
            advertisements. You may review the support materials and/or the device
            settings for the respective operating systems to opt-out of tailored
            in-app advertisements.
          </p>
        </PolicySubsection>
      </PolicySection>

      <PolicySection id="sharing" title="How We Share and Disclose Your Information">
        <PolicyWarning>
          <p>
            NOTICE: We may sell your sensitive personal data. With your consent
            where required, we may share your information for our business
            purposes in the following ways:
          </p>
        </PolicyWarning>

        <PolicySubsection title="Affiliates and Subsidiaries">
          <p>
            We may share information we collect within ForMars to deliver products
            and services to you, ensure a consistent level of service across our
            products and services, and enhance our products, services, and your
            customer experience.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Health Care Providers and Services">
          <p>
            We share your information with third-party health care providers: (i)
            to schedule and fulfill appointments and provide health care services
            as part of the Services, (ii) to whom you send messages through our
            Services, and (iii) for other treatment, payment or health care
            operations purposes, including pharmacy services, upon your request.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Service Providers">
          <p>
            We share your information with select third parties who use the
            information to perform services on our behalf. They provide a variety
            of services to us, including billing, credit card processing,
            content/service enhancements, sales, marketing, advertising, analytics,
            research, customer service, shipping and fulfillment, data storage, IT
            and security, fraud prevention, payment processing, and auditing,
            consulting, and legal services. These entities may also include health
            care organizations, pharmacies, and other third parties we use to
            support our business or in connection with the administration and
            support of the Services.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Advertising Networks (unless you opt out)">
          <p>
            Please see the &quot;Online Advertising&quot; section above for details
            about how we share information with advertising partners.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Joint Service Providers">
          <p>
            These are entities that jointly offer or provide services or products
            with us through the ForMars platform. These entities collect and use
            data according to their own terms and privacy policies.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Protection of ForMars and Others">
          <p>
            By using the Services, you acknowledge and agree that we may access,
            keep and share the information we collect and maintain about you if
            required to do so by law or in a good faith belief that such access,
            retention or disclosure is reasonably necessary to: (a) comply with
            legal process (e.g. a subpoena or court order); (b) enforce our Terms
            of Use, this Privacy Policy, or other contracts with you, including
            investigation of potential violations thereof; (c) respond to claims
            that any content violates the rights of third parties; (d) respond to
            your requests for customer service; and/or (e) protect the rights,
            property or personal safety of ForMars, its agents and affiliates, its
            users and/or the public. This includes exchanging information with
            other companies and organizations for fraud protection, and
            spam/malware prevention, and similar purposes.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Business Transfers">
          <p>
            As we continue to develop our business, we may buy, merge, or partner
            with other companies. In such transactions, (including in contemplation
            of such transactions) user information may be among the transferred
            assets. If a portion or all of our assets are sold or transferred to a
            third-party, customer information (including your email address) would
            likely be one of the transferred business assets. If such transfer is
            subject to additional mandatory restrictions under applicable laws, we
            will comply with such restrictions.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Public Forums/User Interactions">
          <p>
            Certain features of our Services make it possible for you to share
            comments publicly or with other users. Any information that you post
            publicly is not confidential, and we may use it for any purpose
            (including in testimonials or other marketing materials). For example,
            if you submit a product review on one of our Websites, we may display
            your review (along with the name provided, if any) on other ForMars
            Websites and on third-party websites. Any information you post openly
            in these ways will be available to the users you shared it with and
            potentially the public at large, and may be accessible through
            third-party search engines. Accordingly, please take care when using
            these features. We are not responsible for how others use the
            information about you that you share with them through the Services.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Testimonials/Reviews">
          <p>
            We may, directly or indirectly, via phone, email, third-party
            application and other methods, solicit or invite you to submit product
            or service reviews, written, video, or otherwise. If you choose to
            submit information in response to this solicitation, including name,
            likeness, image, product or service review, or any other materials,
            you consent to our use of your name, likeness, and other information in
            marketing materials, or testimonials on our website or third-party
            websites.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Consent">
          <p>
            We may also disclose your information in other ways you direct us to
            and when we have your consent.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Aggregate/De-Identified Information">
          <p>
            We reserve the right to create Aggregate/De-Identified Data from the
            information we collect through the Services and our sharing of such
            Aggregate/De-Identified Data is in our discretion.
          </p>
        </PolicySubsection>

        <p>We do not share your data internationally at this time.</p>
      </PolicySection>

      <PolicySection id="marketing-choices" title="Your Marketing Choices">
        <p>
          You may request that we update or delete your personal information by
          sending us an email at{" "}
          <a
            href="mailto:legal@formars.care"
            className="text-primary underline underline-offset-4"
          >
            legal@formars.care
          </a>
          . We will use commercially reasonable efforts to correct or delete your
          information. Please see &quot;Your Rights&quot; below for more about your
          data rights.
        </p>

        <PolicySubsection title="Opt-out of Communications">
          <p>
            You may opt out of communications or marketing-related emails by
            clicking the &quot;Unsubscribe&quot; link at the bottom of each such
            email. You may continue to receive Service-related and other
            non-marketing communications by following the instructions in a
            particular communication (such as a text message) or by sending an
            email with your communication preferences to{" "}
            <a
              href="mailto:legal@formars.care"
              className="text-primary underline underline-offset-4"
            >
              legal@formars.care
            </a>
            .
          </p>
        </PolicySubsection>

        <PolicySubsection title="Disabling Cookies">
          <p>
            In addition to updating your preferences in our Cookie Consent, you may
            be able to refuse or disable cookies by adjusting your web browser
            settings. Because each web browser is different, please consult the
            instructions provided by your web browser (typically in the
            &quot;help&quot; section). Please note that you may need to take
            additional steps to refuse or disable Local Shared Objects and similar
            technologies. For example, Local Shared Objects can be controlled
            through the instructions on Adobe&apos;s Setting Manager page. If you
            choose to refuse, disable, or delete these technologies, some of the
            functionality of the Services may no longer be available to you.
          </p>
        </PolicySubsection>

        <PolicySubsection title="Do Not Track Signals">
          <p>
            Some Internet browsers may be configured to send &quot;Do Not
            Track&quot; signals to the online services that you visit. We
            currently do not currently respond to do not track signals. To find
            out more about &quot;Do Not Track,&quot; please visit{" "}
            <a
              href="http://www.allaboutdnt.com"
              className="text-primary underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              http://www.allaboutdnt.com
            </a>
            .
          </p>
        </PolicySubsection>

        <PolicySubsection title="Your Rights">
          <p>
            Your local laws may allow you to request that we do any or all of the
            following:
          </p>
          <PolicyList
            items={[
              "Prevent the processing of your information for direct-marketing purposes (including any direct marketing processing based on profiling).",
              "Update or rectify information which is out of date or incorrect.",
              "Delete certain information which we are holding about you.",
              "Oppose, cancel, or restrict the way that we process and disclose certain information.",
              "Transfer your information to a third-party provider of services.",
              "Revoke your consent for the processing of your information.",
            ]}
          />
          <p>
            We will consider all requests and provide our response within the time
            period stated by applicable law. Please note, however, that certain
            information may be exempt from such requests in some circumstances,
            which may include if we need to keep processing your information for
            our legitimate interests, to comply with a legal obligation. We may
            request you provide us with information necessary to confirm your
            identity before responding to your request as required or permitted by
            applicable law. If you would like further information in relation to
            your legal rights under applicable law, or would like to exercise those
            rights, please email us at{" "}
            <a
              href="mailto:legal@formars.care"
              className="text-primary underline underline-offset-4"
            >
              legal@formars.care
            </a>
            . Please be sure to include your name, address (including the state
            where you reside), and email address so we can respond to your request
            in the time frame required under your state&apos;s laws.
          </p>
          <p>
            If you submit a request and we deny your request, you also may have the
            right to appeal such determination. To appeal, please submit your
            request with the subject line &quot;Data Rights APPEAL&quot; to{" "}
            <a
              href="mailto:legal@formars.care"
              className="text-primary underline underline-offset-4"
            >
              legal@formars.care
            </a>
            , along with the original determination and reason for appeal. We will
            comply with the laws of your state of residence when processing and
            resolving such appeal request. You may also file a complaint with your
            state&apos;s attorney general if you think your appeal or request was
            not handled according to your state&apos;s laws. You can find contact
            information for your state&apos;s attorney general at{" "}
            <a
              href="https://www.naag.org/find-my-ag/"
              className="text-primary underline underline-offset-4"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://www.naag.org/find-my-ag/
            </a>
            .
          </p>
        </PolicySubsection>

        <PolicySubsection title="Shine the Light Disclosure">
          <p>
            The California &quot;Shine the Light&quot; law gives residents of
            California the right under certain circumstances to ask us how we share
            certain categories of personal information (as defined in the Shine the
            Light law) with third parties for their direct marketing purposes.
          </p>
        </PolicySubsection>
      </PolicySection>

      <PolicySection id="protection" title="How We Protect Your Information">
        <p>
          ForMars takes a variety of technical and organizational security measures
          to protect your information against accidental or unlawful destruction or
          accidental loss, alteration, unauthorized disclosure or access. However,
          no method of transmission over the Internet, and no means of electronic or
          physical storage, is absolutely secure. As such, you acknowledge and
          accept that we cannot guarantee the security of your information
          transmitted to, through, or on our Services or via the Internet and that
          any such transmission is at your own risk. Where we have given you (or
          where you have chosen) a password that enables you to access the Services,
          you are responsible for keeping this password confidential. We ask you not
          to share your password with anyone. The information you share in public
          areas may be viewed by any user of the Services.
        </p>
        <p>
          We do not knowingly allow people under the age of 18 to create accounts
          that allow access to our Services. If we learn that we have collected
          personal information directly from a child under the age of 13 through our
          Services, we will take reasonable steps to delete that information as soon
          as practicable. If you believe someone under the age of 13 has provided us
          with personal information, please email{" "}
          <a
            href="mailto:legal@formars.care"
            className="text-primary underline underline-offset-4"
          >
            legal@formars.care
          </a>
          .
        </p>
      </PolicySection>

      <PolicySection id="retention" title="Retention of Your Information">
        <p>
          We keep your information for no longer than necessary for the purposes
          for which it is processed. The length of time for which we retain
          information depends on the purposes for which we collected and use it
          and/or as required to comply with applicable laws. To determine the
          appropriate retention period for your information, we will consider the
          amount, nature, and sensitivity of the information, the potential risk of
          harm from unauthorized use or disclosure of your information, the
          purposes for which we use your information, and whether we can achieve
          those purposes through other means, and the applicable legal
          requirements.
        </p>
      </PolicySection>

      <PolicySection id="arbitration" title="Arbitration Agreement and Class Action Waiver">
        <p>
          By agreeing to this Privacy Policy, you expressly consent to arbitrate
          any Dispute arising out of or in any way related to this Privacy Policy,
          or your use of the Services according to the terms and conditions of the
          binding individual arbitration agreement and class action waiver found in
          our{" "}
          <a
            href="/terms"
            className="text-primary underline underline-offset-4"
          >
            Terms of Service
          </a>
          .
        </p>
      </PolicySection>

      <PolicySection id="revisions" title="Revisions to Our Privacy Policy">
        <p>
          We reserve the right to change this Privacy Policy at any time to reflect
          changes in the law, our data collection and use practices, the features of
          our Services, or advances in technology. We will make the revised Privacy
          Policy accessible through the Services, so you should review it
          periodically. The date this Privacy Policy was last revised is identified
          at the top of the document. You are responsible for periodically
          monitoring and reviewing any updates to the Privacy Policy. If we make a
          material change to the Privacy Policy, we will provide you with
          appropriate notice according to legal requirements. Your continued use of
          our Websites or applications after such amendments (and notice, where
          applicable) will be deemed your acknowledgment of these changes to this
          Privacy Policy.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="Contacting Us">
        <p>
          If you have any questions or concerns about our Privacy Policy, or if you
          wish to submit a data subject access, deletion, or opt-out request
          according to the state law where you reside, please contact our privacy
          officer at{" "}
          <a
            href="mailto:legal@formars.care"
            className="text-primary underline underline-offset-4"
          >
            legal@formars.care
          </a>
          . Please be sure to include your name, address (including the state where
          you reside), and email address so we can respond to your request in the
          time frame required under your state&apos;s laws.
        </p>
      </PolicySection>
    </>
  );
}
