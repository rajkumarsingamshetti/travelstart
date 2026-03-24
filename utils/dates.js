export function getRandomDates() {
  const today = new Date();

  const departOffset = Math.floor(Math.random() * 28) + 2;
  const returnOffset = Math.floor(Math.random() * 10) + 1;

  const departDate = new Date(today);
  departDate.setDate(today.getDate() + departOffset);

  const returnDate = new Date(departDate);
  returnDate.setDate(departDate.getDate() + returnOffset);

  const format = (date) => {
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}-${month}-${year}`;  // ✅ DD-MM-YYYY
  };

  return {
    departDate: format(departDate),
    returnDate: format(returnDate)
  };
}