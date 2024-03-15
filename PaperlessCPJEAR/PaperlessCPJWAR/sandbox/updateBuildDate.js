const packageJson = require("./package");
const fs = require("fs");

function convertDateFormat(dateString){
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October",
        "November", "December"];
    const [month, day, year] = dateString.split("/");

    return `${months[month-1]} ${day}, ${year}`;
}

function updateBuildDate() {
    const now = new Date();
    const dateTimeString = now.toLocaleString();
    const [dateString, timeString] = dateTimeString.split(", ");
    const [hours, minutes] = timeString.split(":");

    packageJson.buildDate = `${convertDateFormat(dateString)} ${hours}:${minutes}`;

    fs.writeFile('package.json', JSON.stringify(packageJson, null, 2), (error) => {
        if (error) {
            console.error(error);
        } else {
            console.log('The build date has been successfully updated.');
        }
    });
}

updateBuildDate();