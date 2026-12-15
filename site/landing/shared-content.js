/**
 * PowerMatch — shared landing-page content (single source of truth).
 *
 * Loaded by BOTH the Danish site (index.html) and the Swedish site
 * (index-se.html) BEFORE support.js, so `window.PM_SHARED` is defined when the
 * dc component renders. Edit the team / reels / reviews here ONCE and every
 * language updates.
 *
 * Localisation: the shared, language-neutral data (person name, photo, video
 * file, review author) lives once. The few display strings that differ by
 * language carry a Swedish sibling field:
 *   faces[].role   + faces[].roleSv
 *   reels[].label  + reels[].labelSv
 *   reviews[].text + reviews[].textSv
 * The Danish page reads role/label/text; the Swedish page reads
 * roleSv || role, labelSv || label, textSv || text — so an unset Swedish field
 * simply falls back to the shared value (never renders empty).
 */
window.PM_SHARED = {
  // ---- Team roster (photo + name shared; role localised) ----
  faces: [
    { name: 'Las Sabir', role: 'Adm. direktør', roleSv: 'VD', img: 'landing/assets/c05e6c16.jpg' },
    { name: 'Sebastian Durrfeldt', role: 'Salgschef', roleSv: 'Försäljningschef', img: 'landing/assets/69bd9b4c.png' },
    { name: 'William Rikard Bagge Chang', role: 'Teamleder', roleSv: 'Teamledare', img: 'landing/assets/5514203e.jpg' },
    { name: 'Andreas Offenberg', role: 'Senior Account Manager', roleSv: 'Senior Account Manager', img: 'landing/assets/ba18088e.png' },
    { name: 'Lasse Shiwani', role: 'Account Manager', roleSv: 'Account Manager', img: 'landing/assets/team-lasse-shiwani.jpg' },
    { name: 'Sylvester Eriksen', role: 'Account Manager', roleSv: 'Account Manager', img: 'landing/assets/team-sylvester-eriksen.jpg' },
    { name: 'Mathias', role: 'Account Manager', roleSv: 'Account Manager', img: 'landing/assets/team-mathias.jpg' },
    { name: 'Kevin Taheryan', role: 'Account Manager', roleSv: 'Account Manager', img: 'landing/assets/team-kevin-taheryan.jpg' },
    { name: 'Jacob Krüth', role: 'Account Manager', roleSv: 'Account Manager', img: 'landing/assets/team-jacob-kruth.jpg' },
    { name: 'Anton Gawel', role: 'Account Manager', roleSv: 'Account Manager', img: 'landing/assets/team-anton-gawel.jpg' },
    { name: 'William Carlsen', role: 'Account Manager', roleSv: 'Account Manager', img: 'landing/assets/team-william-carlsen.jpg' },
    { name: 'Laurits Haeusler', role: 'Account Manager', roleSv: 'Account Manager', img: 'landing/assets/team-laurits-haeusler.jpg' },
    { name: 'Matilde Boelt Hansen', role: 'HR-konsulent', roleSv: 'HR-konsult', img: 'landing/assets/daf76ab1.jpg' },
    { name: 'Amalie Stender Lundorf', role: 'HR-konsulent', roleSv: 'HR-konsult', img: 'landing/assets/7bfd4bba.jpg' },
    { name: 'Ali Al-Ansari', role: 'HR-konsulent', roleSv: 'HR-konsult', img: 'landing/assets/ca54e28e.jpg' },
    { name: 'Laura Zoe Madsen', role: 'HR-konsulent', roleSv: 'HR-konsult', img: 'landing/assets/team-laura-zoe-madsen.jpg' },
    { name: 'Michelle Trinderup', role: 'Kundeservice', roleSv: 'Kundtjänst', img: 'landing/assets/be2d1314.jpg' },
    { name: 'Maria Drejer-Jensen', role: 'Kundeservice', roleSv: 'Kundtjänst', img: 'landing/assets/team-maria-drejer-jensen.jpg' },
    { name: 'Sarah Dyrhave', role: 'Kundeservice', roleSv: 'Kundtjänst', img: 'landing/assets/team-sarah-dyrhave.jpg' },
    { name: 'Caroline de Klauman', role: 'Brand Content Manager', roleSv: 'Brand Content Manager', img: 'landing/assets/team-caroline-de-klauman.jpg' },
    { name: 'Pranto Kumar Pashi', role: 'Lead Designer', roleSv: 'Lead Designer', img: 'landing/assets/4d098e46.jpg' },
    { name: 'Patrick André', role: 'Automationsspecialist', roleSv: 'Automationsspecialist', img: 'landing/assets/92b679ea.png' },
    { name: 'Nicholai Rindom', role: 'Financial Controller', roleSv: 'Financial Controller', img: 'landing/assets/c1d67b48.jpg' }
  ],

  // ---- Reels (video file shared; caption localised) ----
  reels: [
    { file: 'reel1.mp4', label: 'En dag på kontoret', labelSv: 'En dag på kontoret' },
    { file: 'reel2.mp4', label: 'Livet som sælger', labelSv: 'Livet som säljare' },
    { file: 'reel3.mp4', label: 'Mød holdet', labelSv: 'Möt teamet' },
    { file: 'reel4.mp4', label: 'Bag kulisserne', labelSv: 'Bakom kulisserna' },
    { file: 'reel5.mp4', label: 'PowerDay', labelSv: 'PowerDay' },
    { file: 'reel6.mp4', label: 'Kultur på holdet', labelSv: 'Kultur i teamet' },
    { file: 'reel7.mp4', label: 'Livet på kontoret', labelSv: 'Livet på kontoret' }
  ],

  // ---- Trustpilot reviews (author shared; quote localised) ----
  reviews: [
    {
      author: 'Sebastian Johnsen Rossow',
      text: '"Jeg havde for nylig en telefonsamtale med Amalie fra PowerMatch, og det var en rigtig god oplevelse. Hun var meget kompetent, høflig og venlig og tog sig god tid til at forklare tingene klart og roligt."',
      textSv: '"Jag hade nyligen ett telefonsamtal med Amalie från PowerMatch, och det var en riktigt bra upplevelse. Hon var mycket kompetent, artig och vänlig och tog sig god tid att förklara saker tydligt och lugnt."'
    },
    {
      author: 'Andreas Poulsen',
      text: '"Jeg blev ringet op af Josefine fra Powermatch, og det var en rigtig god oplevelse. Hun var utroligt hjælpsom og meget behagelig at tale med. Josefine var dygtig til at forklare processerne på en klar måde."',
      textSv: '"Jag blev uppringd av Josefine från PowerMatch, och det var en riktigt bra upplevelse. Hon var otroligt hjälpsam och mycket behaglig att prata med. Josefine var duktig på att förklara processerna på ett tydligt sätt."'
    },
    {
      author: 'Mervan Bakir',
      text: '"Jeg har haft fornøjelsen af at blive hjulpet af Ali Al-Ansari hos Powermatch, og jeg kan kun give mine bedste anbefalinger. Ali udviste fra start en høj grad af professionalisme, nærvær og ægte interesse."',
      textSv: '"Jag har haft nöjet att bli hjälpt av Ali Al-Ansari hos PowerMatch, och jag kan bara ge mina bästa rekommendationer. Ali visade från start en hög grad av professionalism, närvaro och äkta intresse."'
    }
  ]
};
