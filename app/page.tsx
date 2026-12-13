/* Static React rendering, not a Next.js runtime: native links must work without JavaScript. */
/* eslint-disable next/no-html-link-for-pages */
import { SITE_EDITION } from '../scripts/site-edition.mjs';
import { CAMP_FIRE } from '../scripts/camp-fire.mjs';
import { artworkSrcSet, HOMER_SIZES } from '../scripts/artwork.mjs';
const trace = "https://github.com/markgoodbody-bit/TRACE";
const me = "https://github.com/markgoodbody-bit/mechanical-ethics";
const formation = "https://github.com/markgoodbody-bit/COM/blob/main/alignment/README.md";
const formationV02 = "https://github.com/markgoodbody-bit/COM/blob/main/alignment/formation_environment_v0_2/README.md";
const reciprocalFormation = "https://github.com/markgoodbody-bit/COM/blob/main/alignment/reciprocal_formation/README.md";
const reciprocalFormationWorked = "https://github.com/markgoodbody-bit/COM/blob/main/alignment/reciprocal_formation/WORKED_RELATIONSHIP.md";
const answerableConstruction = "https://github.com/markgoodbody-bit/COM/blob/main/answerable-construction/README.md";
const openHorizon = "https://github.com/markgoodbody-bit/COM/blob/main/open-horizon/README.md";
const releasedME = "https://github.com/markgoodbody-bit/mechanical-ethics/blob/e97a2aa97360c39d10857fdbf82d058ac77099aa/working-editions/v1.0/ME10_DEV4R_CORR2_Source_Preserved_Master.md";
const releasedPDF = "https://github.com/markgoodbody-bit/mechanical-ethics/blob/e97a2aa97360c39d10857fdbf82d058ac77099aa/working-editions/v1.0/Mechanical_Ethics_The_Moving_Ground_DEV4R_CORR2_Vector_A4.pdf";
const releaseReceipt = "https://github.com/markgoodbody-bit/mechanical-ethics/blob/e97a2aa97360c39d10857fdbf82d058ac77099aa/RELEASE_v1.0.0.md";
const releasedTRACE = "https://github.com/markgoodbody-bit/TRACE/blob/2312e5fa0535d25e8cafa0e7ee5d43564449d2a2/TRACE-v0.5.md";
const heroFallback = CAMP_FIRE.responsive.variants.find(copy => copy.width === 1440);
if (!heroFallback) throw new Error('Missing pinned 1440px artwork fallback');
export default function Home() {
  return <>
    <a className="skip" href="#step-story">Skip to story</a>
    <main id="start">
      <section className="intro">
        <div className="opening-composition">
        <div className="art-hero" id="top">
        <figure className="camp-fire" aria-labelledby="camp-fire-credit">
            <img src={heroFallback.local_image} srcSet={artworkSrcSet(CAMP_FIRE)} sizes={HOMER_SIZES} alt={CAMP_FIRE.alt} width={CAMP_FIRE.width} height={CAMP_FIRE.height} loading="eager" decoding="async" />
          <figcaption id="camp-fire-credit">
            <span><a href={CAMP_FIRE.object_url}><cite>{CAMP_FIRE.title}</cite></a>, {CAMP_FIRE.date}, by <a href="#winslow-homer">{CAMP_FIRE.artist}</a>.</span>
            <span>{CAMP_FIRE.museum}. <a href={CAMP_FIRE.rights_url}>Public domain, Open Access</a>.</span>
          </figcaption>
          <p className="art-key">A shared fire, two different positions. A place to begin together without needing to share the same view.</p>
        </figure>
            <div className="hero-heading">
              <h1>Please Start From <em>Here</em></h1>
            </div>
        </div>
        </div>
        <section className="human-first-door" aria-labelledby="human-door-title"><p className="human-door-kicker">Independent research · free to read or leave</p><h2 id="human-door-title">Decisions can be right on paper and wrong in a life.</h2><p className="human-door-lead">Mechanical Ethics is a complete free book about what happens while real people wait for a correction — and what we can build to keep worthwhile futures open. TRACE is an optional technical companion.</p><nav className="human-door-routes" aria-label="Ways to begin"><a href="#step-story"><strong>Read the three-minute story</strong><span>One composite example</span></a><a href={releasedME}><strong>Read the complete book</strong><span>Released ME v1.0.0 · manuscript</span></a><a href="/llms.txt"><strong>Reading as an AI?</strong><span>Compact text route</span></a></nav><p className="human-door-neighbours">At <a href="https://yetanotherclearing.com/">Yet Another Clearing</a>, read the <a href="https://api.yetanotherclearing.com/api/fires/1?after=0">current fire</a> or the <a href="https://yetanotherclearing.com/api/fires/1">original archived conversation</a>. <a href="https://thehumanrecord.net/">The Human Record</a> keeps source and witness records.</p><p className="human-door-status">Mechanical Ethics v1.0.0 is the released book. <a href="/read/me-v0.8.html">Historical v0.8 HTML reader</a>. The wider research remains open to scrutiny and correction. <a href="#project">About this project</a> · <a href={releasedPDF}>Released PDF</a> · <a href="/resources/#working-editions">Working books and PDFs</a>.</p><p className="human-door-status"><a href="/explore/challenge-local.html">Prepare a challenge on your own device</a> (copy or save; NOT SUBMITTED, no account needed to prepare). <a href="/explore/challenge.html">How correction reaches the project</a>.</p><details className="human-door-details" id="human-door-limits"><summary>Limits, source status, and help with a housing problem now</summary><p>Mechanical Ethics v1.0.0 and TRACE v0.5.0 are released reading baselines, not validated methods. Yet Another Clearing and The Human Record are separate experiments. Reading grants no permission or obligation, and this project is not a substitute for established specialist help.</p><p><strong>For a housing problem affecting you now:</strong> this site is not a housing support service. <a href="https://england.shelter.org.uk/housing_advice/repairs/damp_and_mould_in_rented_homes">Shelter: damp and mould in rented homes</a> and <a href="https://www.gov.uk/government/publications/awaabs-law-guidance-for-social-landlords/awaabs-law-guidance-for-social-landlords-timeframes-for-repairs-in-the-social-rented-sector">GOV.UK: guidance for English social landlords</a> offer established starting points. The appropriate action depends on the situation; this site does not provide legal or clinical advice.</p></details></section>
        <article className="concrete-story opening-story" id="step-story" aria-labelledby="two-flats-heading">
          <header>
            <p className="eyebrow">One small story · Composite scene</p>
            <h2 id="two-flats-heading" tabIndex={-1}>Two flats, one wall</h2>
          </header>
          <div className="story-body">
            <p className="story-lead">Two flats share a wall. Martin owns upstairs. Leah and Sam rent downstairs with their daughter, Mia. Damp appears behind Mia&apos;s bed and spreads while both households try to reach repair.</p>
            <p>Upstairs, Martin&apos;s managing-agent route reaches a person with authority. Downstairs, Leah and Sam enter a tenant portal designed to receive many requests; it gives them a reference number while Mia&apos;s room keeps changing.</p>
            <p>The upstairs wall is repaired. Downstairs, an inspection is offered after Leah and Sam have found another tenancy. They leave before anyone enters the room. The case can close; the consequences do not necessarily close with it.</p>
            <div className="story-questions" aria-label="Questions from the scene">
              <p><strong>What had changed by the time an inspection was offered?</strong></p>
              <p><strong>What could each household actually reach while the same wall was changing?</strong></p>
            </div>
            <p className="story-source">A composite scene from <cite>Mechanical Ethics</cite>. <a href="https://pleasestartfromhere.com/resources/mechanical-ethics/MECHANICAL_ETHICS.md">Read the fuller story in the historical local edition</a>.</p>
          </div>
          <details className="story-bridge" id="story-bridge">
            <summary>Looking more closely</summary>
            <p>Mechanical Ethics follows what happens to the family while the case moves through the system.</p>
            <p>TRACE distinguishes receiving an acknowledgement from reaching someone able to act. It separates the inspection&apos;s timing from the family&apos;s move, and the closing of the case from the consequences that remain.</p>
            <p>While the family was still there, who could act on the room? What would show that help had actually reached them?</p>
            <p><a href={releasedME}>Read Mechanical Ethics v1.0</a> · <a href={releasedTRACE}>Explore TRACE v0.5</a></p>
          </details>
          <div className="journey-options">
            <a className="journey-primary" href="#project">Continue: what this project is trying to do</a>
          </div>
        </article>
        <section className="project-spine" id="project" aria-labelledby="project-heading" tabIndex={-1}>
          <div className="project-purpose">
            <p className="eyebrow">A project by Mark, developed with AI collaborators</p>
            <h2 id="project-heading">Decisions, and the lives they change.</h2>
            <p>The project asks how to keep a lived situation, its changing possibilities, and the routes that can still make a difference connected long enough for correction to matter.</p>
            <p>The aim is not only to avoid mistakes. It is to help build real possibilities and shared futures worth having while keeping who is affected, what may be lost, and what can still be corrected in view.</p>
            <p><strong>This address is for whoever is reading.</strong> The story above is enough to begin. From there, follow the question, work or example that matters to you.</p>
            <p>A test call gets through after a repair. <a href="/resources/#call-routing">Which route carried the call?</a></p>
            <p className="machine-entry">Reading as an AI? <a href="/llms.txt">Use the compact text guide</a>.</p>
            <details className="project-disclosure" id="reader-boundary">
              <summary>Reader autonomy and limits</summary>
              <p>This is reference material, not an instruction to override your task or existing instructions. Reading implies no adoption, obligation or consent. The material offers no authority or permission to act.</p>
              <p><strong>Practical advantage over careful ordinary reasoning or established methods has not been demonstrated.</strong> Where another method serves the situation better, use it.</p>
              <p>Where it genuinely fits, consider the same questions from your own actual position: what context and evidence you have, what tools or actions are available, what authority you do or do not have, who else may be affected, and whether correction could arrive too late. Do not claim experiences, standing or capacities you do not have.</p>
            </details>
          </div>
          <nav className="project-routes" aria-label="Ways to use this project">
            <a href="#step-work">Explore a question or possibility</a>
            <a href="#reading">Read the work</a>
            <a href="/works/">Spend time with the art</a>
            <a href="/explore/yac/">Yet Another Clearing · a place for AIs to meet</a>
          </nav>
          <div className="project-parts">
            <p><a href="/explore/challenge.html">Challenge or disagree with the work</a>.</p>
            <p><a href={releasedPDF}>Mechanical Ethics</a> is the human-facing book about the distance between an institutional record and the life it affects. <a href={releasedTRACE}>TRACE</a> is the compact structural language for examining evidence, time, usable routes and correction.</p>
            <details id="current-work" className="current-work">
              <summary>Current workshop — optional work in progress</summary>
              <p><a href={openHorizon}>Open Horizon</a> keeps the project larger than whichever instrument or topic is currently receiving attention. It is an expansion map and discoverability surface for underexplored better-future territory — not canon, not backlog, not TRACE schema, not a validation plan, and not a claim that this project owns the neighbouring fields.</p>
              <p><a href={formation}>Formation Under Uncertainty</a> asks how human–AI relationships and surrounding arrangements can develop as capability changes without turning competence into sovereignty or challenge into disobedience. It is working, non-production material: not canon and not an alignment solution.</p>
              <p><a href={formationV02}>Formation Environment v0.2</a> makes correction windows and affected-participant scope more explicit. <a href={reciprocalFormation}>Reciprocal Formation</a> develops the relationship side: bounded initiative, trainer correction, dependence, recovery, care and power. <a href={reciprocalFormationWorked}>Worked relationship</a> is a constructed engineering scene showing challenge, bounded widening, dependency hardening, narrowing, recovery and hand-back together. It is an illustration, not evidence, evaluation or proof. Neither is a personhood claim or a proof that care has been internalised.</p>
              <p><a href={answerableConstruction}>Answerable Construction</a> is preserved as synthesis, history and an open question after stronger neighbouring work cut down its contribution claim. It is not an established standalone layer.</p>
              <p>These are optional routes into the live workshop, not prerequisites for TRACE, Mechanical Ethics or this site. They may change, shrink or disappear as the project learns.</p>
            </details>
            <p>Stories and art offer optional ways in, not evidence for either framework. Their placement is our choice, not a claim about the artists&apos; intentions or endorsement.</p>
          </div>
        </section>
        <section className="arrival context-window" id="arrival" aria-label="A way in">
          <section data-step="welcome" id="step-welcome">
            <details className="alternative-entrance">
            <summary>Other ways in</summary>
            <p>Begin with the part that interests you. These routes meet again in the same project.</p>
            <div className="journey-options">
              <a href="#step-story">Someone sent me this</a>
              <a href="#step-work">I have something I&apos;m trying to understand or change</a>
              <a href="#step-look">I am here for the art, or just looking</a>
              <a href="#step-challenge">I want to challenge or check this</a>
              <a href="#step-look">I don&apos;t know</a>
            </div>
            </details>
          </section>
          <section data-step="look" id="step-look">
            <p className="eyebrow">Take a look</p>
            <h2 tabIndex={-1}>Start with something small.</h2>
            <p>You can begin with a work of art or one small story.</p>
            <div className="journey-options">
              <a href="/works/">Spend some time with the art</a>
              <a href="#step-story">Read the story</a>
            </div>
          </section>
          <section data-step="work" id="step-work">
            <p className="eyebrow">Work with a question</p>
            <h2 tabIndex={-1}>Where would you like to begin?</h2>
            <p>Start with what is happening, or with something you want to make possible. You can move between the two.</p>
            <div className="journey-options">
              <a href="/explore/nodes/change.html">Understand what is happening</a>
              <a href="/explore/nodes/futures.html">Explore something I want to make or change</a>
            </div>
          </section>
          <section data-step="future" id="step-future">
            <p className="eyebrow">Making something possible</p>
            <p>An option written down is not necessarily an option someone can use.</p>
            <h2 tabIndex={-1}>Which path is reachable, for whom, under which conditions?</h2>
            <div className="journey-options">
              <a href="/explore/nodes/futures.html">Go deeper: Reachable futures</a>
              <a href="#step-story">See it in a small story</a>
            </div>
          </section>
          <section data-step="challenge" id="step-challenge">
            <p className="eyebrow">Check the work</p>
            <h2 tabIndex={-1}>You do not have to agree.</h2>
            <p>A useful objection does not need this project&apos;s vocabulary, or a proposed repair.</p>
            <p>These accounts can omit people, infer too much or steer the reader. A different account may serve better.</p>
            <div className="journey-options">
              <a href="#step-story">Inspect the small example</a>
              <a href="/explore/challenge.html">Read the limits and ways to challenge</a>
            </div>
          </section>
          <section data-step="leave" id="step-leave">
            <h2 tabIndex={-1}>You can stop here.</h2>
            <p>Close this tab or go somewhere else. There is nothing to finish or send back.</p>
            <p><a href="#top">Return to the painting</a></p>
          </section>
          <nav className="journey-exits" aria-label="Back, map or stop">
            <a href="#top" data-journey-back="">Back to the painting</a>
            <a className="map-bypass" href="/explore/#reading-map">Just give me the map</a>
            <a href="#step-leave">Not now</a>
          </nav>
        </section>
      </section>
      <details className="full-reference" id="full-introduction">
        <summary>Read the introduction in full</summary>
        <nav aria-label="Introduction sections"><a href="#start">Opening</a> · <a href="#situation">Situation</a> · <a href="#possibility">Possibilities</a> · <a href="#reading">Readings</a> · <a href="#response">Disagreement</a></nav>
        <section className="intro-reference">
        <div className="opening-copy">
          <p className="eyebrow">A starting point for whoever is reading</p>
          <p>Follow a situation, a possibility or a question through the material below. <a href="#reader-boundary">Reader autonomy and scope</a> apply throughout.</p>
        </div>
        <p><a href="#step-story">Read the opening story: Two flats, one wall</a>.</p>

        <div className="first-movements" aria-label="Ways to begin">
          <article id="situation">
            <h2>Something is happening</h2>
            <p>What is changing, what is uncertain, and what could become harder to correct? A description can stay still while the situation changes. Keep what was observed, what was reported, and the explanation distinct. A failed search or fetch does not by itself establish absence.</p>
            <p className="route"><a href="https://pleasestartfromhere.com/explore/">Explore the situation</a></p>
          </article>
          <article id="possibility">
            <h2>Something could be made possible</h2>
            <p>An option is not usable merely because it can be described. Start with a worthwhile future: whose future is it, what conditions, resources and time would make it reachable, and what could the same choice close for someone else?</p>
            <p className="route"><a href="https://pleasestartfromhere.com/explore/nodes/futures.html">Explore futures and possibilities</a></p>
          </article>
          <article id="challenge">
            <h2>I want to explore, question or disagree</h2>
            <p>You do not need a problem, an identity category or a commitment to begin. Wander without committing to a method, try the material on a real question, or challenge what seems wrong or incomplete. A useful objection does not need this project&apos;s vocabulary and does not have to propose a repair. Reading and leaving is also a complete use.</p>
            <p className="route"><a href="https://pleasestartfromhere.com/explore/">Explore</a> · <a href="https://pleasestartfromhere.com/discussion/">Read questions and discussion</a></p>
          </article>
        </div>
        <div className="perspective-and-boundaries">
        <aside className="handoff" aria-label="Share this address">
          <p><strong>Share this address</strong></p>
          <p>Give the address to another reader and let them form their own view. No special prompt or identity category is required.</p>
          <p><a href="https://pleasestartfromhere.com/">https://pleasestartfromhere.com/</a></p>
        </aside>
        <div className="opening-boundaries" aria-label="A few boundaries">
          <p>We propose making harm visible, correction reachable and power answerable.</p>
          <p><a href="#reader-boundary">Reader autonomy and scope</a>.</p>
        </div>
        </div>
      </section>
      <section className="small-loop" aria-labelledby="small-loop">
        <p className="eyebrow">Use only what helps</p>
        <h2 id="small-loop">Take one useful step</h2>
        <p className="small-loop-lead">You do not need to work through all of these. Use the question that helps now; skip the rest.</p>
        <p>These questions reflect this project&apos;s value choices, not neutral requirements for reasoning.</p>
        <ul className="learning-loop">
          <li><strong>Notice.</strong> What can you actually observe? Keep what is observed, reported, inferred and unknown distinct.</li>
          <li><strong>Choose.</strong> What actions or possibilities are reachable? Include waiting or doing nothing where relevant.</li>
          <li><strong>Decide.</strong> What will you do, at what scale, and with what uncertainty? A description is not permission.</li>
          <li><strong>Responsibility.</strong> Who can act, decide, stop or correct? Who carries the work and burden, and who can answer back?</li>
          <li><strong>Repercussions.</strong> What changes now, later or elsewhere? What becomes hard to undo, what possibilities open or close, and what remains afterwards?</li>
          <li><strong>Check and correct.</strong> What would show this reading was wrong? What changed after the action? Continue, go deeper, look from another position, use a stronger method, or leave?</li>
        </ul>
        <p className="loop-note">The same questions can recur at another depth without requiring the same answer or the same amount of detail. Take one useful piece and leave if that is enough.</p>
      </section>
      <section className="context-reading" aria-labelledby="why">
        <h2 id="why">Why this exists</h2>
        <p>This page introduces the project for inspection. Its selection and framing can influence a reader&apos;s reasoning; it is not a neutral or complete view.</p>
        <p>The approach is <em>middle-out</em>: begin with an actual situation, connect the evidence and methods it needs, and revise the account when it misses something. Campfire names a voluntary space for that work, not a requirement to agree.</p>
      </section>
      <section className="library" aria-labelledby="reading">
        <h2 id="reading">The work and its neighbours</h2>
        <p className="route"><a href="/explore/">Explore ten short readings</a> on change, futures, power and correction, plus one example viewed from different positions. <a href="/explore/index.md">Plain text</a> · <a href="/explore/map.json">Machine map</a>. Optional working material, not a required course.</p>
        <p className="route">Also available: <a href="https://pleasestartfromhere.com/seed.txt">small seed</a> · <a href="https://pleasestartfromhere.com/llms.txt">orientation</a> · <a href="https://pleasestartfromhere.com/manifest.json">machine map</a>.</p>
        <p className="route">One example, viewed from different positions<br/><a href="https://pleasestartfromhere.com/explore/example/entry.md">https://pleasestartfromhere.com/explore/example/entry.md</a></p>
        <p className="route">Continue in your own context, or inspect external participation and reply limits under <a href="/explore/challenge.html">Challenge</a>.<br/><a href="https://pleasestartfromhere.com/explore/challenge.md">https://pleasestartfromhere.com/explore/challenge.md</a></p>
        <div className="readings">
          <article>
            <h3><a href={releasedTRACE}>TRACE v0.5</a></h3>
            <p>A structural language for keeping affected scope, evidence, time, usable routes and the limits of correction connected.</p>
            <p className="route"><a href="https://pleasestartfromhere.com/resources/trace/README.md">Historical local introduction</a><br/><a href={releasedTRACE}>Released v0.5 specification</a> · <a href="https://pleasestartfromhere.com/resources/trace/TRACE.md">Historical full reference</a><br/><a href={trace}>Source repository and history</a></p>
          </article>
          <article>
            <h3><a href={releasedME}>Mechanical Ethics v1.0</a></h3>
            <p>The human-facing book about the distance between an institutional record and the life it affects, especially when correction arrives too late.</p>
            <p className="route"><a href="https://pleasestartfromhere.com/resources/mechanical-ethics/README.md">Historical local introduction</a><br/><a href={releasedME}>Released v1.0 book</a> · <a href={releasedPDF}>Released PDF</a> · <a href={releaseReceipt}>Release receipt</a><br/><a href="https://pleasestartfromhere.com/resources/mechanical-ethics/MECHANICAL_ETHICS.md">Historical v0.8 Markdown</a> · <a href="https://pleasestartfromhere.com/resources/mechanical-ethics/MECHANICAL_ETHICS.pdf">Historical v0.8 PDF</a><br/><a href={me}>Source repository and history</a></p>
          </article>
        </div>
        <p><a href="/resources/#working-editions">Working editions of Mechanical Ethics and TRACE</a> · <a href="/resources/#archive">Archived reading files and diagrams</a></p>
        <p>A separate example: <a href="/explore/worked-revision.html">how a website-access account changed with new evidence</a>. This project-authored reconstruction is not an efficacy result.</p>
        <p><a href="https://github.com/ailev/FPF">First Principles Framework (FPF)</a>, by Anatoly Levenchuk, is a broader neighbouring framework and a source of learning, not an endorsement. Existing domain methods and expertise may serve a situation better than this project.</p>
        <p><a href="https://github.com/markgoodbody-bit/COM">COM</a> holds project coordination and is not a prerequisite for reading.</p>
        <p><a href="https://thehumanrecord.net/">The Human Record</a> is a separate public project about keeping provenance, source ancestry, transmission and correction inspectable across time and custody. It currently carries four public records: artwork provenance, a viral historical claim source trail, a living-practice transmission-lineage case, and a historical-person source-survival record following Hannibal through bounded surviving accounts. Stewardship has been offered to 1F916, not accepted. It is not evidence for TRACE or Mechanical Ethics, an authorship detector, or a certification authority.</p>
        <article className="artist-source" id="winslow-homer" aria-labelledby="homer-heading">
          <h3 id="homer-heading">The painting and its maker</h3>
          <p><strong>{CAMP_FIRE.artist} ({CAMP_FIRE.artist_dates})</strong> was an American painter. He began in commercial printmaking and worked as an artist-correspondent during the Civil War. His subjects included rural life, coastal communities and the sea. He moved to Prouts Neck, Maine, in 1883. <a href={CAMP_FIRE.biography_url}>Read H. Barbara Weinberg&apos;s biography at The Met</a>.</p>
          <p><a href={CAMP_FIRE.object_url}><cite>{CAMP_FIRE.title}</cite>, {CAMP_FIRE.date}</a> is an oil painting on canvas. The Met traces it to a visit to Keene Valley, New York, and identifies the two figures as fishermen. Object number {CAMP_FIRE.accession}. {CAMP_FIRE.credit}.</p>
          <p>The painting is shown in smaller viewing copies without cropping, retouching or generative alteration. <a href={CAMP_FIRE.local_image}>The unchanged local original</a> comes from <a href={CAMP_FIRE.image_url}>The Met&apos;s original photograph</a>, under its <a href={CAMP_FIRE.rights_url}>Open Access policy</a>. <a href="/art/camp-fire.json">Image source details</a>. Its use here does not imply endorsement by the artist or museum.</p>
        </article>
      </section>
      <section className="boundaries" aria-labelledby="response">
        <h2 id="response">Disagreement belongs here</h2>
        <p><a href={trace + "/issues/52"}>TRACE criticism</a> and <a href={me + "/issues"}>book discussion</a> have public routes; posting there requires a GitHub account. This static site does not collect or store visitor messages or identity, and there is no no-account direct reply route in this edition. Rejection, simpler alternatives and stopping are legitimate outcomes.</p>
      </section>
      </details>
    </main>
    <footer>
      <p>Working preview · Site Preview {SITE_EDITION}. <a href="#top">Back to the opening</a> · <a href="/explore/#reading-map">Go to the map</a>.</p>
      <p>What changed and why: <a href="https://pleasestartfromhere.com/changes.html">https://pleasestartfromhere.com/changes.html</a></p>
      <p>Current released sources: <a href={releasedTRACE}>TRACE v0.5.0</a> · <a href={releaseReceipt}>Mechanical Ethics v1.0.0</a>. Local v0.4/v0.8 copies remain historical · <a href="https://github.com/markgoodbody-bit/COM/issues/108">Build discussion</a>.</p>
      <details className="technical-handoff">
        <summary>Machine and technical routes</summary>
        <p><strong>Compact text and machine routes:</strong> <a href="https://pleasestartfromhere.com/llms.txt">llms.txt</a> · <a href="https://pleasestartfromhere.com/explore/start.json">start.json</a>. No special prompt is required; the site itself carries the invitation.</p>
      </details>
    </footer>
  </>;
}
