import type { BirthdayMember } from './birthday-service';

export const MONTHS = [
  '',
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

export function sortBirthdays(members: BirthdayMember[]) {
  return [...members].sort((a, b) => {
    const aValue =
      (a.birthday_month ?? 0) * 100 +
      (a.birthday_day ?? 0);

    const bValue =
      (b.birthday_month ?? 0) * 100 +
      (b.birthday_day ?? 0);

    return aValue - bValue;
  });
}

export function isBirthdayToday(member: BirthdayMember) {
  const today = new Date();

  return (
    member.birthday_day === today.getDate() &&
    member.birthday_month === today.getMonth() + 1
  );
}

export function getTodayBirthdays(
  members: BirthdayMember[]
) {
  return members.filter(isBirthdayToday);
}

export function getDaysUntilBirthday(
  member: BirthdayMember
) {
  if (
    member.birthday_day == null ||
    member.birthday_month == null
  ) {
    return Number.MAX_SAFE_INTEGER;
  }

  const today = new Date();

  const birthday = new Date(
    today.getFullYear(),
    member.birthday_month - 1,
    member.birthday_day
  );

  birthday.setHours(0, 0, 0, 0);

  const current = new Date(today);

  current.setHours(0, 0, 0, 0);

  if (birthday < current) {
    birthday.setFullYear(today.getFullYear() + 1);
  }

  const diff =
    birthday.getTime() - current.getTime();

  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function getNextBirthday(
  members: BirthdayMember[]
) {
  if (members.length === 0) {
    return null;
  }

  return [...members].sort(
    (a, b) =>
      getDaysUntilBirthday(a) -
      getDaysUntilBirthday(b)
  )[0];
}