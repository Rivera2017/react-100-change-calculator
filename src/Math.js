// export default function calculateChange(amountRecevied, amountDue) {
//   let change = amountRecevied - amountDue;
//   return change.toFixed(2);
// }

export default function calculateChange(amountReceived, amountDue) {
  let change = Math.round((amountReceived - amountDue) * 100);
  const result = {};

  if (amountReceived < amountDue) {
    const missing = (amountDue - amountReceived).toFixed(2);
    result.moreMoney = "Additional money owed is $" + missing;
    return result;
  }

  result.total = ((amountReceived - amountDue).toFixed(2));

  const bills = [
    ["TwentyDollarBill", 2000],
    ["TenDollarBill", 1000],
    ["FiveDollarBill", 500],
    ["Dollars", 100],
    ["Quarters", 25],
    ["Dimes", 10],
    ["Nickels", 5],
    ["Pennies", 1],
  ];

  for (let [name, value] of bills) {
    let count = Math.floor(change / value);
    if (count > 0) result[name] = count;
    change %= value;
  }

  return result;
}
