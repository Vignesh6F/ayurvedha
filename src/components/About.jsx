import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { LeafBranch } from './Decor.jsx';

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal className="about__media">
          <div className="about__media-inner">
            <div className="about__image-main">
              <img
                src="/images/thiruvalluvar.jpeg"
                alt="thiruvalluvar, the Tamil poet and philosopher, author of the Thirukkural"
                width={1488}
                height={1057}
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="about__frame-line" aria-hidden="true" />
          </div>
          <LeafBranch className="about__branch" />
        </Reveal>

        <div className="about__content">
          <Reveal>
            <SectionHeading
              eyebrow="Thirukkural"
              title={<>Thirukkural <em>948</em></>}
              description={'Thirukkural 948 ("நோய்நாடி நோய்முதல் நாடி...") serves as the foundational diagnostic principle in Siddha medicine, defining its pathology branch known as Noi Naadal and Noi Mudhal Naadal.'}
              align="left"
              id="about-title"
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="about__article">
              <h3>The Thirukkural Verse (Kural 948)</h3>
              <p>From the chapter Marundhu (Medicine), Thiruvalluvar outlines a four-step clinical approach:</p>
              <p className="about__tamil">
                நோய்நாடி நோய்முதல் நாடி அதுதணிக்கும்<br />
                வாய்நாடி வாய்ப்பச் செயல்.
              </p>
              <p>(Noi naadi noi mudhal naadi adhu thanikkum / Vaai naadi vaaippach cheyal)</p>
              <ul>
                <li><strong>Noi Naadi (நோய் நாடி).</strong> Diagnose the exact nature of the illness through its clinical signs and symptoms.</li>
                <li><strong>Noi Mudhal Naadi (நோய் முதல் நாடி).</strong> Trace the root cause (etiology) of the disease, such as diet, lifestyle, or environmental factors.</li>
                <li><strong>Adhu Thanikkum Vaai Naadi (அது தணிக்கும் வாய் நாடி).</strong> Identify the appropriate line of treatment or remedy to pacify the condition.</li>
                <li><strong>Vaaippach Cheyal (வாய்ப்பச் செயல்).</strong> Administer the treatment accurately and suitably according to the patient&apos;s body constitution without error.</li>
              </ul>

              <h3>Role in Siddha Medicine</h3>
              <p>In academic and clinical Siddha medicine—such as the curriculum at the National Institute of Siddha—this couplet directly names and structures the department of pathology (Noi Naadal and Noi Mudhal Naadal):</p>
              <ul>
                <li><strong>Root-Cause Focus.</strong> Siddha physicians avoid merely suppressing symptoms; they use Noi Mudhal Naadal to find underlying imbalances in the three humors (Uyir Thathukkal: Vali, Azhal, Iyam) and the 96 basic principles (Thathuvam).</li>
                <li><strong>Diagnostic Methods (Envagai Thervu).</strong> To fulfill Noi Naadi, Siddha relies on eight primary diagnostic examinations: Naadi (pulse reading), Sparisam (palpation/touch), Naa (tongue), Niram (color), Mozhi (voice/speech), Vizhi (eyes), Malam (stool), and Moothiram (urine).</li>
                <li><strong>Individualized Care.</strong> The final step (Vaaippach Cheyal) requires tailoring herbal, mineral, or dietary therapies (Pathiyam) specifically to the patient&apos;s Udal Iyal (body constitution) and the current season.</li>
              </ul>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
