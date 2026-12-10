import { v4 as uuid } from 'uuid';

import eventt from '../../assets/images/events/eventt.jpg';
import eventAll from '../../assets/images/events/eventAll.jpg';
// import sep24 from '../../assets/images/events/greek-sep24.JPEG';
// import sep10 from '../../assets/images/events/paris-sep-10.jpg';
// import sep29 from '../../assets/images/events/jack-sep-12.jpeg';
// import sep17 from '../../assets/images/events/vatche-sep17.JPEG';
// import oct8 from '../../assets/images/events/laverdad-oct8.png';
// import oct15 from '../../assets/images/events/greek-oct15.jpeg';
import oct22 from '../../assets/images/events/kami-oct22.jpeg';
import oct29 from '../../assets/images/events/paris-oct29.jpeg';
import oct13 from '../../assets/images/events/grisha-oct13.JPEG';
import nov10 from '../../assets/images/events/jack-nov10.png';
import nov5 from '../../assets/images/events/vatche-nov5.png';
import nov19 from '../../assets/images/events/greeknight-nov19.png';
import nov12 from '../../assets/images/events/mediterenian-nov12.PNG';
import dec31 from '../../assets/images/events/marjana-dec31.PNG';
import dec10 from '../../assets/images/events/greek-dec10.png'
import jan19 from '../../assets/images/events/jack-jan19.png'
import dec17 from '../../assets/images/events/mediterenian-dec17.png'
import jan10 from '../../assets/images/events/tyom-jan10.png'
import jan7 from '../../assets/images/events/vatche-jan7.png'

const now = new Date();

// 🔹 Original Events Array
const eventsMock = [
  {
    id: uuid(),
    title: 'Tyom',
    description: 'Live sound with his best live entertaining program',
    date: {}, // not needed for template
    imgUrl: eventt,
    isRecurring: true,
  },
  {
    id: uuid(),
    title: 'MARJANA',
    description: 'WITH HER BEST LIVE ENTERTAINING PROGRAM',
    date: {}, // not needed for template
    imgUrl: eventAll,
    isRecurring: true,
  },
  // {
  //   id: uuid(),
  //   title: 'Vatche & His Band',
  //   description: 'The Legendary Maestro of Mediterranean Music',
  //   date: { day: '17', month: 'Sep', year: '2026' },
  //   imgUrl: sep17,
  //   isRecurring: false,
  //   eventUrl: "https://www.opentable.com/booking/experiences-availability?rid=1323949&restref=1323949&experienceId=793227&utm_source=external&utm_medium=referral&utm_campaign=shared"
  // },
  // {
  //   id: uuid(),
  //   title: 'GREEK NIGHT',
  //   description: 'Live Greek Music, Fine Dining, AUTHENTIC EXPERIENCE',
  //   date: { day: '24', month: 'Sep', year: '2026' },
  //   imgUrl: sep24,
  //   isRecurring: false,
  //   eventUrl: "https://www.opentable.com/booking/experiences-availability?rid=1323949&restref=1323949&experienceId=778335&utm_source=external&utm_medium=referral&utm_campaign=shared"
  // },
  // {
  //   id: uuid(),
  //   title: 'Paris Chansons',
  //   description:
  //       'A Beautiful Journey Through French Music Featuring Aznavour, Macias, Dassin, Piaf, Zaz, Dalida, Adamo, and more — plus beloved Italian and Russian gypsy classics.',
  //   date: { day: '10', month: 'Sep', year: '2026' },
  //   imgUrl: sep10,
  //   isRecurring: false,
  //   eventUrl: "https://www.opentable.com/booking/experiences-availability?rid=1323949&restref=1323949&experienceId=785193&utm_source=external&utm_medium=referral&utm_campaign=shared"
  // },
  // {
  //   id: uuid(),
  //   title: 'Jack Jr',
  //   description: 'Jack Assadourian is a comedian of Armenian and Mexican descent who has gained popularity for his unique perspective and hilarious observations on life.',
  //   date: { day: '29', month: 'Sep', year: '2026' },
  //   imgUrl: sep29,
  //   isRecurring: false,
  //   eventUrl: "https://www.tixr.com/groups/jackjrcomic/events/jack-jr-at-katsin-in-glendale-september-29th-202884"
  // },
  {
    id: uuid(),
    title: 'Paris Chansons',
    description:
        'A Beautiful Journey Through French Music Featuring Aznavour, Macias, Dassin, Piaf, Zaz, Dalida, Adamo, and more — plus beloved Italian and Russian gypsy classics.',
    date: { day: '29', month: 'Oct', year: '2026' },
    imgUrl: oct29,
    isRecurring: false,
  },
  // {
  //   id: uuid(),
  //   title: 'GREEK NIGHT',
  //   description: 'Live Greek Music, Fine Dining, AUTHENTIC EXPERIENCE',
  //   date: { day: '15', month: 'Oct', year: '2026' },
  //   imgUrl: oct15,
  //   isRecurring: false,
  // },
  // {
  //   id: uuid(),
  //   title: 'LA VERDAD',
  //   description: 'Fine Dining, Live Music',
  //   date: { day: '08', month: 'Oct', year: '2026' },
  //   imgUrl: oct8,
  //   isRecurring: false,
  // },
  {
    id: uuid(),
    title: 'Grisha Aghakhanyan',
    description: 'Performing TOP 10 OF RABIZ Live',
    date: { day: '13', month: 'Oct', year: '2026' },
    imgUrl: oct13,
    isRecurring: false,
    eventUrl: "https://www.opentable.com/booking/experiences-availability?rid=1323949&restref=1323949&experienceId=818681&utm_source=external&utm_medium=referral&utm_campaign=shared"
  },
  {
    id: uuid(),
    title: 'KAMI FRIENDS',
    description: 'LIVE MUSIC, FINE DINING, MEDITERRANEAN EXPERIENCE',
    date: { day: '22', month: 'Oct', year: '2026' },
    imgUrl: oct22,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'Jack Jr',
    description: 'Jack Assadourian is a comedian of Armenian and Mexican descent who has gained popularity for his unique perspective and hilarious observations on life.',
    date: { day: '10', month: 'Nov', year: '2026' },
    imgUrl: nov10,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'GREEK NIGHT',
    description: 'Live Greek Music, Fine Dining, AUTHENTIC EXPERIENCE',
    date: { day: '19', month: 'Nov', year: '2026' },
    imgUrl: nov19,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'Vatche & His Band',
    description: 'The Legendary Maestro of Mediterranean Music',
    date: { day: '5', month: 'Nov', year: '2026' },
    imgUrl: nov5,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'MARJANA, TUYN PROJECT & DJ',
    description: 'NEW YEAR EVE AT KATSIN',
    date: {day: '31', month: 'Dec', year: '2026'}, // not needed for template
    imgUrl: dec31,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'MEDITERRANEAN',
    description: 'DANCING, MEDITERRANEAN EXPERIENCE, FINE DINING',
    date: {day: '12', month: 'Nov', year: '2026'}, // not needed for template
    imgUrl: nov12,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'GREEK NIGHT',
    description: 'Live Greek Music, Fine Dining, AUTHENTIC EXPERIENCE',
    date: { day: '10', month: 'Dec', year: '2026' },
    imgUrl: dec10,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'Vatche & His Band',
    description: 'The Legendary Maestro of Mediterranean Music',
    date: { day: '7', month: 'Jan', year: '2027' },
    imgUrl: jan7,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'MEDITERRANEAN',
    description: 'AFFAIR PARTY',
    date: {day: '17', month: 'Dec', year: '2026'}, // not needed for template
    imgUrl: dec17,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'Jack Jr',
    description: 'Jack Assadourian is a comedian of Armenian and Mexican descent who has gained popularity for his unique perspective and hilarious observations on life.',
    date: { day: '19', month: 'Jan', year: '2027' },
    imgUrl: jan19,
    isRecurring: false,
  },
  {
    id: uuid(),
    title: 'Tyom',
    description: 'Birthday Solo Concert',
    date: { day: '10', month: 'Jan', year: '2027' }, // not needed for template
    imgUrl: jan10,
    isRecurring: true,
  },
];

const formatDateString = ({ day, month, year }) => {
  const properMonth = month.charAt(0).toUpperCase() + month.slice(1).toLowerCase();
  return new Date(`${properMonth} ${day}, ${year}`);
};

// 🔹 Separate Recurring Event Template
const recurringTemplates = eventsMock.filter(e => e.isRecurring);

// 🔹 Process only non-recurring events
const nonRecurringEvents = eventsMock
  .filter(e => !e.isRecurring)
  .map(e => ({
    ...e,
    eventDate: formatDateString(e.date),
  }));

// 🔹 Split into upcoming and past
const upcoming = nonRecurringEvents
  .filter(e => e.eventDate >= now)
  .sort((a, b) => a.eventDate - b.eventDate);

const past = nonRecurringEvents
  .filter(e => {
    const twoMonthsAgo = new Date();
    twoMonthsAgo.setMonth(twoMonthsAgo.getMonth() - 2);
    return e.eventDate < now && e.eventDate >= twoMonthsAgo;
  })
  .sort((a, b) => b.eventDate - a.eventDate);

// 🔹 Final exports
export const upcomingEventsMock = [...recurringTemplates, ...upcoming];

export const pastEventsMock = [...past];
