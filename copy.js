const ticketPrice = 800;
const age = 56;
const isStudent = true;
if (age < 10) {
    const ticketPrice = 0;
    console.log(ticketPrice);
    if (isStudent === true) {
        // 10% discount
        const discount = (ticketPrice * 10) / 100;
        const payAmound = ticketPrice - discount;
        console.log(payAmound);
    } else if (age > 50) {
        // 10% discount
        const discount = (ticketPrice * 10) / 100;
        const payAmound = ticketPrice - discount;
        console.log(payAmound);
    }
}
