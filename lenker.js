// =====================================================================
//  LENKER – dette er den eneste filen du vanligvis trenger å endre.
// =====================================================================
//
//  Hver lenke ser slik ut:
//    {c:'Kategori', i:'ikon', t:'Tittel', d:'Kort beskrivelse', u:'https://lenke', k:'søkeord'},
//
//  c = kategori (må være en av dem i KATEGORIER under)
//  i = ikon: it, key, wifi, ticket, print, cal, money, user, doc, shield, alert, phone, book
//  t = tittelen som vises
//  d = kort beskrivelse under tittelen
//  u = selve lenken (eller tel:+4722000000 for telefon)
//  k = ekstra søkeord, så folk finner lenken med andre ord (kan stå tom: '')
//
//  Husk komma etter hver linje, og bruk enkle anførselstegn '...'.
// =====================================================================

const APP = {
  navn: 'Brukerhjelp',
  undertittel: 'Alt du trenger, samlet på ett sted',
  telefon: '22 00 00 00',                      // TODO: bytt til USN IT sitt ekte nummer
  sakLenke: 'https://example.com/it/sak'       // TODO: bytt til USN IT sin saksportal
};

const KATEGORIER = ['IT-hjelp', 'HR og lønn', 'Skjemaer', 'Sikkerhet', 'Kontakt'];

const LENKER = [
  {c:'IT-hjelp',i:'ticket',t:'Meld inn sak til IT',d:'Opprett en sak hvis noe ikke virker',u:'https://www.usn.no/about-usn/it-services/it-support/',k:'feil support brukerstøtte servicedesk'},
  {c:'IT-hjelp',i:'key',t:'Bytt eller tilbakestill tofaktor',d:'Selvbetjening, også når du er låst ute',u:'https://mfa.usn.no',k:'låst innlogging pin mfa'},
  {c:'IT-hjelp',i:'wifi',t:'Koble til trådløst nett og VPN',d:'Oppsett for PC, Mac og mobil',u:'https://min.usn.no/startside-student/tjenester-for-studenter/it-support/tradlost-nett-wi-fi/',k:'wifi vpn hjemmekontor internett'},
  {c:'IT-hjelp',i:'print',t:'Skrivere og utskrift',d:'Legg til skriver og hent utskrifter',u:'https://webprint.usn.no/',k:'printer skann kopi'},
  {c:'IT-hjelp',i:'key',t:'Konto og passord',d:'Tilbakestill passordet for kontoen din',u:'https://konto.usn.no',k:'tilbakestill passordet'},
  // {c:'HR og lønn',i:'money',t:'Lønnsslipp og reiseregning',d:'Se lønn, levere utlegg og kjøring',u:'https://example.com/hr/lonn',k:'utlegg reise kvittering'},
  // {c:'Skjemaer',i:'doc',t:'Alle skjemaer',d:'Komplett oversikt over interne skjemaer',u:'https://example.com/skjema',k:'blankett søknad'},
  // {c:'Sikkerhet',i:'alert',t:'Meld avvik eller sikkerhetshendelse',d:'Phishing, tapt utstyr eller datalekkasje',u:'https://example.com/sikkerhet/avvik',k:'phishing svindel virus mistet'},
  // {c:'Kontakt',i:'phone',t:'IT-brukerstøtte',d:'Telefon 22 00 00 00 · hverdager 08–16',u:'tel:+4722000000',k:'ring telefon support'},
  // {c:'Kontakt',i:'user',t:'Ansattkatalog',d:'Finn kolleger, avdelinger og ledere',u:'https://example.com/katalog',k:'kolleger telefonliste'}
];
