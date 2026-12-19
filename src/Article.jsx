// import React from 'react';

// export const sectionLinks = [
//   { id: 'policy', title: 'Authority and policy' },
//   { id: 'seniority', title: 'Seniority and merit' },
//   { id: 'leadership', title: 'The right to lead' },
//   { id: 'engine', title: 'The engine of an organisation' },
// ];

// export default function Article({ articleRef }) {
//   return (
//     <article id="essay" ref={articleRef}>
//       <section id="policy" aria-label="Authority and policy">
//         <p className="lead">Being an HR professional is, indeed, a fascinating career choice. Imagine being entrusted with the responsibility of managing some of India's finest engineering talent without necessarily having experienced the academic competition, intellectual challenges, and years of rigorous preparation that shaped their professional journeys.</p>
//         <p>What makes this profession even more fascinating is that, after spending a certain number of years in an organisation, one apparently acquires a corporate superpower—the authority to determine the professional suitability of individuals whose technical capabilities one may not even be qualified to evaluate.</p>
//         <p>Imagine an HR professional introducing a recruitment policy tomorrow stating that the organisation will only hire individuals who do not consume tea, coffee, or juice.</p>
//         <p>A candidate might have graduated from one of India's premier engineering institutions, possess exceptional problem-solving abilities, and demonstrate outstanding technical competence. Unfortunately, the candidate drinks coffee.</p>
//         <p>And there goes the candidature.</p>
//         <p>The justification? <em>It is an HR policy.</em></p>
//         <p>The fascinating question is no longer whether the policy makes sense, but whether anyone possesses the authority to question the intellectual reasoning behind it.</p>
//         <p>A policy should derive its legitimacy from the quality of its reasoning, not merely from the designation of the person who introduced it. Otherwise, even the most irrational decision can be institutionalised under the respectable label of organisational policy.</p>
//         <p>Having the authority to make decisions does not necessarily mean having the competence to make the right decisions. Memorising company policies is not leadership. Forwarding management instructions is not strategic thinking. Scheduling meetings is not problem-solving. And repeating the phrase "as per company policy" is certainly not a substitute for independent professional judgment.</p>
//       </section>

//       <section id="seniority" aria-label="Seniority and merit">
//         <p>I strongly believe that the challenges an individual encounters throughout their journey significantly influence the depth of their thinking, maturity of judgment, and ability to appreciate the struggles of others. However, when professional exposure is limited, expecting extraordinary depth of judgment merely because someone has accumulated years of corporate experience is a rather ambitious assumption.</p>
//         <p>After all, spending ten years in an organisation does not necessarily mean acquiring ten years' worth of wisdom. Sometimes, it simply means repeating the experience of one year ten times.</p>
//         <p className="pull"><strong>Seniority is a measurement of time, not necessarily a measurement of competence.</strong></p>
//         <p>Now, consider the journey of an engineering professional who has entered the technology industry through one of India's premier engineering institutions.</p>
//         <p>Years of preparation to crack JEE, years of rigorous engineering education, countless hours dedicated to programming, problem-solving, mastering complex technologies, and continuously competing in an industry where technical knowledge becomes obsolete at an extraordinary pace.</p>
//         <p>These individuals are expected to demonstrate their competence repeatedly throughout their careers. Their knowledge is tested, their performance is measured, and their professional relevance depends upon their ability to continuously evolve.</p>
//         <p>Against this background, an important question arises: should someone who has neither experienced nor meaningfully understood these challenges exercise unquestionable authority over such individuals?</p>
//         <p>A professional with a B.Tech from a premier engineering institution, complemented by an MBA from a premier management institution, may possess a more comprehensive understanding of both technical talent and organisational management. But regardless of educational qualifications, the authority to govern technical talent must be supported by demonstrated competence, sound judgment, and a genuine understanding of the profession.</p>
//         <p>A designation cannot compensate for the absence of these qualities.</p>
//       </section>

//       <section id="leadership" aria-label="The right to lead">
//         <p>History offers a particularly valuable lesson in this regard.</p>
//         <p className="pull"><strong>A significant number of empires throughout history have collapsed, in part, because the authority to rule was inherited rather than earned, and succession was determined by entitlement rather than competence.</strong></p>
//         <p>The fundamental mistake was assuming that occupying a position of power automatically made someone worthy of that position.</p>
//         <p className="hindi"><em>यहाँ राजा का बेटा राजा नहीं बनेगा। राजा वही बनेगा जो उसका हक़दार होगा, जिसमें राज करने की काबिलियत होगी।</em></p>
//         <p>Corporate organisations must learn from the same historical mistake. Replace hereditary privilege with organisational seniority, and the underlying danger remains remarkably similar.</p>
//         <p>Authority without competence, power without accountability, and decision-making without sufficient understanding are not foundations of effective leadership. They are organisational liabilities.</p>
//       </section>

//       <section id="engine" aria-label="The engine of an organisation">
//         <p>Let us also acknowledge a fundamental reality of the technology industry.</p>
//         <p>A technology organisation is built upon engineering, innovation, intellectual capability, and technical excellence. Developers build the products, design the architecture, maintain the infrastructure, solve complex engineering problems, and create the technological value upon which the organisation's commercial success depends.</p>
//         <p>HR performs an important supporting function within this ecosystem. Its responsibility is to attract, retain, and facilitate talent—not to establish professional supremacy over it.</p>
//         <p className="pull feature"><strong>Supporting the engine of an organisation does not make one the engine itself.</strong></p>
//         <p className="declaration">Let me make one thing absolutely clear: <strong>HR can manage developers, but HR cannot rule developers.</strong></p>
//         <p>Management is an organisational responsibility; ruling requires demonstrated competence, intellectual credibility, and a genuine understanding of the capabilities of those over whom one exercises authority.</p>
//         <p>An HR designation, irrespective of its seniority, does not automatically confer these qualities. Merely spending a considerable number of years in an organisation cannot establish professional superiority over individuals who have dedicated years to academic excellence, engineering, programming, and complex problem-solving.</p>
//         <p>There is absolutely nothing wrong with HR managing developers. The problem begins when the administrative authority to manage talent is mistaken for the intellectual authority to judge, dictate, or undermine that talent without appropriate expertise.</p>
//         <p className="pull"><strong>HR is an essential part of the organisational ecosystem, but being part of an ecosystem does not automatically qualify someone to rule its foundation.</strong></p>
//         <p>The ability to influence someone's career should demand a greater degree of responsibility, not create an illusion of superiority.</p>
//         <p>The right to lead must be earned through competence, not acquired merely through designation or years of service.</p>
//         <p>If developers constitute the technological foundation of an organisation, then what exactly qualifies an HR professional to exercise unchecked authority over the very foundation upon which that organisation stands?</p>
//         <p>Perhaps that is a question worth addressing before introducing another policy to evaluate the competence of technical talent.</p>
//         <p className="closing"><strong>Before questioning the competence of those who help build the organisation, perhaps it is equally important to evaluate the competence of those who claim the authority to govern them.</strong></p>
//       </section>

//       <div className="end-mark" aria-label="End of essay">◆</div>
//     </article>
//   );
// }


import React from 'react';

export const sectionLinks = [
  { id: 'policy', title: 'Authority and policy' },
  { id: 'seniority', title: 'Seniority and merit' },
  { id: 'leadership', title: 'The right to lead' },
  { id: 'engine', title: 'The engine of an organisation' },
];

export default function Article({ articleRef }) {
  return (
    <article id="essay" ref={articleRef}>
      <section id="policy" aria-label="Authority and policy">
        <p className="lead">Being an HR professional is, indeed, a fascinating career choice. Imagine being entrusted with the responsibility of managing some of India's finest engineering talent without necessarily having experienced the academic competition, intellectual challenges, and years of rigorous preparation that shaped their professional journeys.</p>
        <p>What makes this profession even more fascinating is that, after spending a certain number of years in an organisation, one apparently acquires a corporate superpower—the authority to determine the professional suitability of individuals whose technical capabilities one may not even be qualified to evaluate.</p>
        <p>Imagine an HR professional introducing a recruitment policy tomorrow stating that the organisation will only hire individuals who do not consume tea, coffee, or juice.</p>
        <p>A candidate might have graduated from one of India's premier engineering institutions, possess exceptional problem-solving abilities, and demonstrate outstanding technical competence. Unfortunately, the candidate drinks coffee.</p>
        <p>And there goes the candidature.</p>
        <p>The justification? <em>It is an HR policy.</em></p>
        <p>The fascinating question is no longer whether the policy makes sense, but whether anyone possesses the authority to question the intellectual reasoning behind it.</p>
        <p>A policy should derive its legitimacy from the quality of its reasoning, not merely from the designation of the person who introduced it. Otherwise, even the most irrational decision can be institutionalised under the respectable label of organisational policy.</p>
        <p>Having the authority to make decisions does not necessarily mean having the competence to make the right decisions. Memorising company policies is not leadership. Forwarding management instructions is not strategic thinking. Scheduling meetings is not problem-solving. And repeating the phrase "as per company policy" is certainly not a substitute for independent professional judgment.</p>

        <p>If HR professionals believe that an organisation has been successfully managed through policies concerning whether individuals consume tea, coffee, or juice, then one must question their actual contribution to organisational growth. Receiving a salary and creating meaningful value are two entirely different things, particularly in a technology organisation where engineering and innovation are primary drivers of revenue.</p>
        <p>If such policies reflect the extent of their professional judgment, they reveal more about their depth of thinking than the competence of the talent being evaluated.</p>
        <p className="pull"><strong>Batting on a flat pitch for years does not make someone an exceptional batsman. True batting ability is tested against swing, spin, and googlies.</strong></p>
        <p>Similarly, spending years within an established organisational system does not necessarily demonstrate the competence required to overcome complex challenges.</p>
        <p className="pull"><strong>Do not mistake favourable batting conditions for exceptional batting ability, or organisational seniority for exceptional professional competence.</strong></p>
      </section>

      <section id="seniority" aria-label="Seniority and merit">
        <p>I strongly believe that the challenges an individual encounters throughout their journey significantly influence the depth of their thinking, maturity of judgment, and ability to appreciate the struggles of others. However, when professional exposure is limited, expecting extraordinary depth of judgment merely because someone has accumulated years of corporate experience is a rather ambitious assumption.</p>
        <p>After all, spending ten years in an organisation does not necessarily mean acquiring ten years' worth of wisdom. Sometimes, it simply means repeating the experience of one year ten times.</p>
        <p className="pull"><strong>Seniority is a measurement of time, not necessarily a measurement of competence.</strong></p>
        <p>Now, consider the journey of an engineering professional who has entered the technology industry through one of India's premier engineering institutions.</p>
        <p>Years of preparation to crack JEE, years of rigorous engineering education, countless hours dedicated to programming, problem-solving, mastering complex technologies, and continuously competing in an industry where technical knowledge becomes obsolete at an extraordinary pace.</p>
        <p>These individuals are expected to demonstrate their competence repeatedly throughout their careers. Their knowledge is tested, their performance is measured, and their professional relevance depends upon their ability to continuously evolve.</p>
        <p>Against this background, an important question arises: should someone who has neither experienced nor meaningfully understood these challenges exercise unquestionable authority over such individuals?</p>
        <p>A professional with a B.Tech from a premier engineering institution, complemented by an MBA from a premier management institution, may possess a more comprehensive understanding of both technical talent and organisational management. But regardless of educational qualifications, the authority to govern technical talent must be supported by demonstrated competence, sound judgment, and a genuine understanding of the profession.</p>
        <p>A designation cannot compensate for the absence of these qualities.</p>
      </section>

      <section id="leadership" aria-label="The right to lead">
        <p>History offers a particularly valuable lesson in this regard.</p>
        <p className="pull"><strong>A significant number of empires throughout history have collapsed, in part, because the authority to rule was inherited rather than earned, and succession was determined by entitlement rather than competence.</strong></p>
        <p>The fundamental mistake was assuming that occupying a position of power automatically made someone worthy of that position.</p>
        <p className="hindi"><em>यहाँ राजा का बेटा राजा नहीं बनेगा। राजा वही बनेगा जो उसका हक़दार होगा, जिसमें राज करने की काबिलियत होगी।</em></p>
        <p>Corporate organisations must learn from the same historical mistake. Replace hereditary privilege with organisational seniority, and the underlying danger remains remarkably similar.</p>
        <p>Authority without competence, power without accountability, and decision-making without sufficient understanding are not foundations of effective leadership. They are organisational liabilities.</p>
      </section>

      <section id="engine" aria-label="The engine of an organisation">
        <p>Let us also acknowledge a fundamental reality of the technology industry.</p>
        <p>A technology organisation is built upon engineering, innovation, intellectual capability, and technical excellence. Developers build the products, design the architecture, maintain the infrastructure, solve complex engineering problems, and create the technological value upon which the organisation's commercial success depends.</p>
        <p>HR performs an important supporting function within this ecosystem. Its responsibility is to attract, retain, and facilitate talent—not to establish professional supremacy over it.</p>
        <p className="pull feature"><strong>Supporting the engine of an organisation does not make one the engine itself.</strong></p>
        <p className="declaration">Let me make one thing absolutely clear: <strong>HR can manage developers, but HR cannot rule developers.</strong></p>
        <p>Management is an organisational responsibility; ruling requires demonstrated competence, intellectual credibility, and a genuine understanding of the capabilities of those over whom one exercises authority.</p>
        <p>An HR designation, irrespective of its seniority, does not automatically confer these qualities. Merely spending a considerable number of years in an organisation cannot establish professional superiority over individuals who have dedicated years to academic excellence, engineering, programming, and complex problem-solving.</p>
        <p>There is absolutely nothing wrong with HR managing developers. The problem begins when the administrative authority to manage talent is mistaken for the intellectual authority to judge, dictate, or undermine that talent without appropriate expertise.</p>
        <p className="pull"><strong>HR is an essential part of the organisational ecosystem, but being part of an ecosystem does not automatically qualify someone to rule its foundation.</strong></p>
        <p>The ability to influence someone's career should demand a greater degree of responsibility, not create an illusion of superiority.</p>
        <p>The right to lead must be earned through competence, not acquired merely through designation or years of service.</p>
        <p>If developers constitute the technological foundation of an organisation, then what exactly qualifies an HR professional to exercise unchecked authority over the very foundation upon which that organisation stands?</p>
        <p>Perhaps that is a question worth addressing before introducing another policy to evaluate the competence of technical talent.</p>
        <p className="closing"><strong>Before questioning the competence of those who help build the organisation, perhaps it is equally important to evaluate the competence of those who claim the authority to govern them.</strong></p>
      </section>

      <div className="end-mark" aria-label="End of essay">◆</div>
    </article>
  );
}










