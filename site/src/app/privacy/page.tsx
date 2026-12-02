import type { Metadata } from "next";
import Link from "next/link";

import { CookieSettingsButton } from "@/components/CookieSettingsButton";
import { CONTACT_EMAIL, SITE_NAME, pageMetadata } from "@/lib/site";

import s from "../legal.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${SITE_NAME} treats your data. Your birth details never leave your device, and you choose which cookies run.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className={s.page}>
      <div className={`wrap ${s.inner}`}>
        <h1 className={`display ${s.title}`}>Privacy Policy</h1>
        <p className={s.updated}>Last updated: 2 December 2026</p>

        <p>
          {SITE_NAME} is run by Vishwajeet Sharma. This page explains what data the site uses, in plain words. The short version:{" "}
          <strong>your birth details stay on your device.</strong>
        </p>

        <h2>Your birth details</h2>
        <p>
          The date, time and place you enter are used only inside your own browser, by the tithi engine that runs there. We do not receive them, and we do not store
          them on any server. There are no accounts.
        </p>
        <p>
          While you use the site, your browser keeps your details for that tab, so they can move from the home page to the finder. They are removed when you refresh the page or close the tab. If you use Copy
          link, the details are inside that link, so anyone you share it with can see them.
        </p>

        <h2 id="cookies">Cookies: your choice</h2>
        <p>Two kinds of cookies are your choice:</p>
        <ul>
          <li>
            <strong>Visit counts: Google Analytics</strong>, from Google, shows us how many people visit and which pages they open.{" "}
            <strong>Microsoft Clarity</strong>, from Microsoft, shows us how pages are used, with heatmaps and recordings of clicks, scrolls and mouse movement. The
            finder form and your results are hidden from its recordings, and it does not record what you type.
          </li>
          <li>
            <strong>Ad measurement: the Meta Pixel</strong>, from Meta, shows us whether our Facebook and Instagram ads bring visitors, and can be used to show our
            ads to people who visited.
          </li>
        </ul>
        <p>What happens before you choose depends on where you are:</p>
        <ul>
          <li>
            <strong>In the European Economic Area, the UK, Switzerland and Quebec</strong>, they load only if you say yes. A small box asks, once you start
            scrolling or after a few seconds. You can accept, decline, or choose what to allow. Until you answer, Google Analytics runs without cookies: it sends
            Google a cookie-free note of the page you opened, which Google uses to estimate how many people visit. If you decline, that stops too.
          </li>
          <li>
            <strong>Everywhere else</strong>, they&apos;re on from your first visit, and a small notice says so. Press Settings in the notice to turn them off.
          </li>
        </ul>
        <p>Two Google Analytics settings are switched on, and both follow the same cookie choice:</p>
        <ul>
          <li>
            <strong>Google signals.</strong> For visitors signed in to a Google account with personalised ads turned on, Google links visits across their
            devices and gives us totals by age group, gender and interests. We see only those totals, never who you are. You can turn it off in{" "}
            <a href="https://myadcenter.google.com/">My Ad Center</a>.
          </li>
          <li>
            <strong>User-provided data.</strong> If you type an email address into a form, such as the newsletter sign-up, Google Analytics may send Google a
            hashed (scrambled) copy to match visits more accurately. Google doesn&apos;t give it back to us, and your birth details are never sent.
          </li>
        </ul>
        <p>
          To know which applies, the site asks our host, Vercel, which country your IP address is in. Only the answer, &quot;ask first&quot; or not, comes back,
          and your browser keeps it until you close the tab. Nobody stores your country.
        </p>
        <p>
          Your browser keeps your choice for 12 months, then we ask again. You can change it at any time with <CookieSettingsButton className={s.link} />, which is
          also at the bottom of every page. If you turn something off that was on, we delete its cookies and reload the page, so it stops.
        </p>
        <p>
          These services can receive things like the page you opened, your device and browser type, your IP address, and how you reached the site. They handle that
          data under their own privacy policies:{" "}
          <a href="https://policies.google.com/privacy">Google</a>, <a href="https://privacy.microsoft.com/privacystatement">Microsoft</a> and{" "}
          <a href="https://www.facebook.com/privacy/policy">Meta</a>. We set up the site so they never
          receive your birth details.
        </p>

        <h2>Ads on this site</h2>
        <p>
          To keep the site free, we may show ads from Google (Google AdSense) on some pages. Ads are always marked as ads. We do not choose the individual ads you
          see, and showing an ad does not mean we recommend it.
        </p>
        <ul>
          <li>
            Google ads show for everyone, and they aren&apos;t part of the cookie box. Google may personalise them: base them on your visits to this site and to
            other websites. You can turn that off in <a href="https://myadcenter.google.com/">My Ad Center</a>.
          </li>
          <li>
            Google and other ad companies working with Google use cookies to show ads, to limit how often you see the same one, and to measure them. Google explains
            this in <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.
          </li>
          <li>
            In the European Economic Area, the UK and Switzerland, Google needs your consent before it uses cookies for ads, and asks for it in its own message.
            Without it, Google shows <a href="https://support.google.com/adsense/answer/9007336">non-personalised ads</a> or{" "}
            <a href="https://support.google.com/adsense/answer/14210870">limited ads</a>, which don&apos;t use your history to choose them.
          </li>
          <li>
            Ad services can receive the same kind of data as above: the page, your device and browser, your IP address and a rough location. They never receive your
            birth details or your email address.
          </li>
        </ul>
        <p>
          You can turn off personalised ads from Google in <a href="https://myadcenter.google.com/">My Ad Center</a>, and from many other ad companies at{" "}
          <a href="https://optout.aboutads.info/">aboutads.info</a> or, in Europe, <a href="https://www.youronlinechoices.eu/">youronlinechoices.eu</a>.
        </p>

        <h2 id="views">Article view counts</h2>
        <p>
          We count how many times each article is opened, to learn which ones help readers and to show the most read ones as Trending. When you open an article,
          your browser sends us its name, and nothing else: no cookie, and nothing about you. We store only a count for each article and each day, in our
          database at <a href="https://upstash.com/trust/privacy.pdf">Upstash</a>. The counts for each day are deleted after 40 days. This works the same
          wherever you are, because it stores nothing on your device and nothing that could identify you.
        </p>

        <h2>The newsletter</h2>
        <p>
          If you subscribe, we keep your email address and, if you give it, your first name. They are stored by{" "}
          <a href="https://www.brevo.com/legal/privacypolicy/">Brevo</a>, which sends the newsletter for us. We use them only to send you the newsletter, and we
          never sell them. Brevo can record whether an email was opened or a link in it was clicked.
        </p>
        <p>
          Every email has an unsubscribe link. You can also email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we will remove you.
        </p>

        <h2>Article notifications</h2>
        <p>
          If you press &quot;Get notified of new articles&quot; and allow it, your browser gives us an address at its maker&apos;s notification service, such as
          Google, Apple or Mozilla, and two keys to encrypt messages. We store only that, with no name or email, in a database run by{" "}
          <a href="https://upstash.com/trust/privacy.pdf">Upstash</a>, and use it only to tell you about new articles. Press &quot;Turn off notifications&quot;, or
          block them in your browser&apos;s settings, and we stop. Addresses that stop working are deleted.
        </p>

        <h2>Cookies and browser storage</h2>
        <div className={s.tableWrap} tabIndex={0} role="region" aria-label="Cookies and browser storage">
          <table className={s.table}>
            <thead>
              <tr>
                <th scope="col">Name</th>
                <th scope="col">From</th>
                <th scope="col">What it does</th>
                <th scope="col">Your choice</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>tithi-consent</td>
                <td>This site</td>
                <td>Remembers your cookie choice for 12 months</td>
                <td>No, it&apos;s needed</td>
              </tr>
              <tr>
                <td>tithi-birth</td>
                <td>This site</td>
                <td>Keeps your details in this tab only, and is never sent anywhere</td>
                <td>No, it&apos;s needed</td>
              </tr>
              <tr>
                <td>tithi-region</td>
                <td>This site</td>
                <td>Remembers, in this tab only, whether the cookie box needs to ask first</td>
                <td>No, it&apos;s needed</td>
              </tr>
              <tr>
                <td>_ga, _ga_*</td>
                <td>Google Analytics</td>
                <td>Tells one visitor from another. Lasts up to 13 months</td>
                <td>Visit counts</td>
              </tr>
              <tr>
                <td>_clck, _clsk</td>
                <td>Microsoft Clarity</td>
                <td>Tells one visitor from another (up to a year) and groups pages into one visit (a day)</td>
                <td>Visit counts</td>
              </tr>
              <tr>
                <td>_fbp, _fbc</td>
                <td>Meta Pixel</td>
                <td>Measures ads and tells one visitor from another</td>
                <td>Ad measurement</td>
              </tr>
              <tr>
                <td>__gads, __gpi, __eoi</td>
                <td>Google AdSense</td>
                <td>Shows ads, limits how often you see the same one, measures them and can personalise them</td>
                <td>Not in the cookie box: in Europe, Google asks itself</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          In Europe, the UK, Switzerland and Quebec, the cookies under Visit counts and Ad measurement need your yes first. Elsewhere they&apos;re on until you turn
          them off. You can change your choice at any time: <CookieSettingsButton className={s.link} />. The same link is in the footer of every page.
        </p>

        <h2>Hosting</h2>
        <p>
          The site is hosted by <a href="https://vercel.com/legal/privacy-policy">Vercel</a>. Like most web hosts, Vercel handles basic technical data, such as IP
          addresses, to deliver pages and keep the service secure.
        </p>

        <h2 id="europe">If you&apos;re in Europe or the UK</h2>
        <p>
          This part is for visitors in the European Economic Area, the UK and Switzerland, where the GDPR and laws like it apply. Everything above applies to you
          too.
        </p>
        <ul>
          <li>
            <strong>Who is responsible.</strong> Vishwajeet Sharma runs {SITE_NAME} and is its &quot;controller&quot;, the person who decides how its data is used.
            Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </li>
          <li>
            <strong>Why we use data.</strong> Google Analytics with cookies, Clarity and the Meta Pixel: only with your consent. Google Analytics without cookies,
            before you answer, and our article view counts: our legitimate interest in knowing how many people read the site. Personalised ads: only with the
            consent Google asks for. Ads that aren&apos;t personalised: our legitimate interest in keeping the site free. The newsletter and article notifications:
            your consent, which you give when you sign up or turn them on. Hosting and security: our legitimate interest in keeping the site running and safe.
          </li>
          <li>
            <strong>You don&apos;t have to agree to anything.</strong> The finder, the blog and every other page work the same if you decline.
          </li>
          <li>
            <strong>How long we keep it.</strong> Your cookie choice: 12 months, in your browser. Google Analytics cookies: up to 13 months. Clarity cookies: up to a
            year. Daily article view counts: 40 days. Your newsletter signup: until you unsubscribe. A notification address: until you turn notifications off or it
            stops working.
          </li>
          <li>
            <strong>Your rights.</strong> You can ask to see, correct or delete your data, to limit or object to its use, and to get a copy to take elsewhere. You can
            take back your consent at any time, which doesn&apos;t affect what happened before. Email us, and we&apos;ll reply within one month.
          </li>
          <li>
            <strong>Complaints.</strong> You can complain to the data protection authority where you live.
          </li>
          <li>
            <strong>Data outside Europe.</strong> Google, Microsoft, Meta, Vercel and Upstash may handle data in the United States and other countries. They say they protect it
            with safeguards the GDPR allows, such as the EU-U.S. Data Privacy Framework and the European Commission&apos;s standard contractual clauses. Brevo is based
            in France.
          </li>
          <li>
            <strong>No automated decisions.</strong> We make no decisions about you by computer alone.
          </li>
        </ul>

        <h2>Your choices</h2>
        <ul>
          <li>Accept, decline or choose in the cookie box, or turn things off from its Settings, and change your mind with Cookie settings at the bottom of any page.</li>
          <li>Clear the site&apos;s data in your browser at any time.</li>
          <li>Unsubscribe from the newsletter with the link in any email.</li>
          <li>Turn off article notifications on the blog, or in your browser&apos;s settings.</li>
          <li>Turn off personalised ads in Google&apos;s My Ad Center, or at aboutads.info.</li>
          <li>To ask about data held by Google or Meta, use the controls those companies provide.</li>
          <li>Email us to ask what we hold about you, or to have it removed. The only data we can hold about you is your newsletter signup.</li>
        </ul>

        <h2>What we never do</h2>
        <p>We never sell your email address, and we never receive your birth details, so we can not sell or share them.</p>

        <h2>Children</h2>
        <p>The site is not aimed at children, and we do not knowingly collect their data.</p>

        <h2>Changes and contact</h2>
        <p>
          If this policy changes, we will update this page and its date. For questions, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. See also our{" "}
          <Link href="/terms">Terms</Link>.
        </p>
      </div>
    </div>
  );
}
