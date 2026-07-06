export const isSlotTaken = (bookings, barberId, time, excludeId = null) => {
  return bookings.some(
    (b) =>
      b?.id !== excludeId &&
      Number(b?.barberId) === Number(barberId) &&
      b?.time === time
  );
};

export const getBarberSchedule = (bookings, barberId) => {
  return bookings.filter(
    (b) => Number(b?.barberId) === Number(barberId)
  );
};