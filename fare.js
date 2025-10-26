let ticketPrice = 800;
const age = 66;

if (age < 10) {
    ticketPrice = 0;
    console.log(ticketPrice);
} else if (age > 10 || age < 60) {
    // 50% discount
    const discount = (ticketPrice * 50) / 100;
    const payAmound = ticketPrice - discount;
    console.log(payAmound);
} else if (age >= 60) {
    // 15% discount
    const discount = (ticketPrice * 15) / 100;
    const payAmound = ticketPrice - discount;
    console.log(payAmound);
} else {
    console.log(ticketPrice);
}
