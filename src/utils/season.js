// December to February: the snow-capped logo, the snow on the login screen and
// the hero. The same three months as the CRM's own winter look.
export function isWinter(date = new Date()) {
  const month = date.getMonth();
  return month === 11 || month <= 1;
}
