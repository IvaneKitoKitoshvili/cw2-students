const students = 23;
const roomSize = 4;

const fullRooms = Math.floor(students / roomSize);
const remaining = students % roomSize;

console.log(fullRooms); // 5
console.log(remaining); // 3


const today = 0;
const daysLater = 10;

const result = (today + daysLater) % 7;

console.log(result); // 3