// Nach dem Google-Apps-Script-Setup hier die Web-App-URL eintragen:
export const config = {
  appsScriptUrl: "https://script.google.com/macros/s/AKfycbzOs15kdXXPTnrf-oKVCp2Cs0rocypke0uaYHExzHXcObGEEnXKkimY-8xN2-VvLUaY/exec",
  event: {
    title: "Gemeindesporttag",
    dateLabel: "Samstag, 16.01.2027",
    place: "Kautz Sportcenter",
    address: "Rhöndorfer Str. 10–13, 50939 Köln",
    paypalEmail: "youngrokseok@gmail.com",
  },
  maxParticipants: 10,
  fees: {
    sporttag: 6,
    pizza: 4,
  },
  activities: [
    { id: "fussball", label: "Fußball Erwachsene (15:30–17:00)", kind: "sport" },
    { id: "fussball-kinder", label: "Fußball Kinder (17:00–18:00)", kind: "sport" },
    { id: "badminton", label: "Badminton (15:30–17:00)", kind: "sport" },
    { id: "sprungplatz", label: "Sprungplatz für Kinder (17:00–18:00)", kind: "sport" },
    { id: "pizza", label: "Pizza-Gemeinschaft (ab 18:30)", kind: "pizza" },
  ],
  program: [
    { name: "Fußball", time: "15:30–17:00 Erwachsene / 17:00–18:00 Kinder" },
    { name: "Badminton", time: "15:30–17:00" },
    { name: "Sprungplatz für Kinder (max. 10 Plätze)", time: "17:00–18:00" },
    { name: "Pizza-Gemeinschaft", time: "ab 18:30" },
  ],
  feeLabel: "Teilnahme am Sporttag: 6 € · Pizzaessen: 4 €",
};

export function participantAmount(activityIds) {
  const selected = config.activities.filter((a) => activityIds.includes(a.id));
  const hasSport = selected.some((a) => a.kind === "sport");
  const hasPizza = selected.some((a) => a.kind === "pizza");
  return (hasSport ? config.fees.sporttag : 0) + (hasPizza ? config.fees.pizza : 0);
}
