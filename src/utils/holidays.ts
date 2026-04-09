export interface Holiday {
  name: string;
  type: 'global' | 'indian';
  description?: string;
}

export const HOLIDAYS_2026: Record<string, Holiday[]> = {
  // Global Holidays
  "2026-01-01": [{ name: "New Year's Day", type: 'global', description: "The first day of the year in the Gregorian calendar, celebrated worldwide with fireworks and festivities." }],
  "2026-01-19": [{ name: "Martin Luther King Jr. Day", type: 'global', description: "A federal holiday in the United States marking the birthday of Martin Luther King Jr., observing his civil rights legacy." }],
  "2026-02-14": [{ name: "Valentine's Day", type: 'global', description: "A cultural and commercial celebration of romance and love in many regions of the world." }],
  "2026-02-16": [{ name: "Presidents' Day", type: 'global', description: "A holiday observed in the US to honor all past presidents, specifically originally celebrating George Washington's birthday." }],
  "2026-03-17": [{ name: "St. Patrick's Day", type: 'global', description: "A cultural and religious celebration held on the traditional death date of Saint Patrick, the foremost patron saint of Ireland." }],
  "2026-04-05": [{ name: "Easter Sunday", type: 'global', description: "A Christian festival and cultural holiday commemorating the resurrection of Jesus from the dead." }],
  "2026-05-10": [{ name: "Mother's Day", type: 'global', description: "A celebration honoring the mother of the family or individual, as well as motherhood and maternal bonds." }],
  "2026-05-25": [{ name: "Memorial Day", type: 'global', description: "A federal holiday in the US for honoring and mourning the U.S. military personnel who died while serving in the Armed Forces." }],
  "2026-06-19": [{ name: "Juneteenth", type: 'global', description: "A federal holiday in the US commemorating the emancipation of enslaved African Americans." }],
  "2026-06-21": [{ name: "Father's Day", type: 'global', description: "A celebration honoring fathers and celebrating fatherhood, paternal bonds, and the influence of fathers in society." }],
  "2026-07-04": [{ name: "Independence Day", type: 'global', description: "A federal holiday in the US commemorating the Declaration of Independence of the United States." }],
  "2026-09-07": [{ name: "Labor Day", type: 'global', description: "A holiday recognizing the American labor movement and the works and contributions of laborers to the development of the US." }],
  "2026-10-12": [{ name: "Columbus Day", type: 'global', description: "A national holiday in many countries of the Americas and elsewhere officially celebrating the anniversary of Christopher Columbus's arrival." }],
  "2026-10-31": [{ name: "Halloween", type: 'global', description: "A celebration observed in many countries dedicated to remembering the dead, including saints, martyrs, and all the faithful departed." }],
  "2026-11-11": [{ name: "Veterans Day", type: 'global', description: "A federal holiday in the US observed annually on November 11, for honoring military veterans of the United States Armed Forces." }],
  "2026-11-26": [{ name: "Thanksgiving Day", type: 'global', description: "A national holiday celebrated on various dates in the United States, Canada, Grenada, Saint Lucia, and Liberia." }],
  "2026-12-25": [{ name: "Christmas Day", type: 'global', description: "An annual festival commemorating the birth of Jesus Christ, observed primarily on December 25 as a religious and cultural celebration." }],
  "2026-12-31": [{ name: "New Year's Eve", type: 'global', description: "The last day of the year in the Gregorian calendar, marked by social gatherings and counting down to the new year." }],

  // Indian Festivals (2026 approximate dates)
  "2026-01-14": [{ name: "Makar Sankranti / Pongal", type: 'indian', description: "A festival day in the Hindu calendar, dedicated to the deity Surya (sun). Multi-day harvest festival in South India." }],
  "2026-01-26": [{ name: "Republic Day", type: 'indian', description: "A public holiday in India honoring the date on which the Constitution of India came into effect on 26 January 1950." }],
  "2026-02-15": [{ name: "Maha Shivaratri", type: 'indian', description: "A Hindu festival celebrated annually in honour of the deity Shiva, meaning 'The Great Night of Shiva'." }],
  "2026-03-04": [{ name: "Holi", type: 'indian', description: "A popular and significant Hindu festival celebrated as the Festival of Colours, Love, and Spring." }],
  "2026-03-20": [{ name: "Eid ul-Fitr", type: 'indian', description: "A religious holiday celebrated by Muslims worldwide that marks the end of the month-long dawn-to-sunset fasting of Ramadan." }],
  "2026-03-27": [{ name: "Ram Navami", type: 'indian', description: "A Hindu festival that celebrates the birthday of Rama, the seventh avatar of the deity Vishnu." }],
  "2026-08-15": [{ name: "Independence Day", type: 'indian', description: "Commemorates the nation's independence from the United Kingdom on 15 August 1947." }],
  "2026-08-28": [{ name: "Raksha Bandhan", type: 'indian', description: "A traditional Hindu ceremony where sisters tie a Rakhi (an amulet) around the wrists of their brothers." }],
  "2026-09-04": [{ name: "Janmashtami", type: 'indian', description: "An annual Hindu festival that celebrates the birth of Krishna, the eighth avatar of Vishnu." }],
  "2026-10-02": [{ name: "Gandhi Jayanti", type: 'indian', description: "An event celebrated in India to mark the birthday of Mahatma Gandhi." }],
  "2026-10-19": [{ name: "Dussehra", type: 'indian', description: "A major Hindu festival celebrated at the end of Navaratri every year, signifying the victory of good over evil." }],
  "2026-11-08": [{ name: "Diwali / Deepavali", type: 'indian', description: "The festival of lights, one of the major festivals celebrated by Hindus, Jains, and Sikhs symbolizing the spiritual victory of light over darkness." }]
};

export function getHolidays(date: Date): Holiday[] {
  // Format as YYYY-MM-DD
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const key = `${year}-${month}-${day}`;
  
  return HOLIDAYS_2026[key] || [];
}

