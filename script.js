// Function to get the current date and time in UTC
function getCurrentDateTime() {
    const now = new Date();
    // Format the date as YYYY-MM-DD HH:MM:SS
    const formattedDate = now.toISOString().slice(0, 19).replace('T', ' ');
    return formattedDate;
}

console.log(getCurrentDateTime());