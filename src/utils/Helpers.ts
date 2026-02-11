/* eslint-disable no-useless-escape */
export const logTrace = (msg: string, type: string, object?: any) => {
  let color = '';
  switch (type) {
    case 'success':
      color = '#5F9EA0';
      break;
    case 'info':
      color = 'DodgerBlue';
      break;
    case 'error':
      color = '#FF9494';
      break;
    case 'start':
      color = '#AFE1AF';
      break;
    default:
      color = 'black';
      break;
  }

  console.log(
    '%c' + msg,
    `color:${color};font-weight:bold`,
    object ? object : '',
  );
};

export const validateEmail = (email: string) => {
  const reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  return reg.test(email) === true ? true : false;
};

export function removeWhiteSpace(str: string) {
  return str?.replace(/\s/g, '');
}

type Message = {
  timestamp: string;
  type: string;
};
export const removeDuplicateTimestamps = (messages: Message[]): Message[] => {
  const uniqueMessages: Record<string, Message> = {};

  // Iterate through the array and keep only the first occurrence of each timestamp
  for (const message of messages) {
    if (!uniqueMessages[message.timestamp]) {
      uniqueMessages[message.timestamp] = message;
    }
  }
  // Convert the object back to an array of messages
  const uniqueMessageArray = Object.values(uniqueMessages);
  return uniqueMessageArray;
};

function isAfterReservationLimit(reservationLimitTime: string): boolean {
  const currentTime = new Date();
  const [hours, minutes] = reservationLimitTime.split(':').map(Number);
  const limitTime = new Date();
  limitTime.setHours(hours, minutes, 0); // Set hours and minutes based on reservation limit time

  return currentTime > limitTime;
}

function getLastDay() {
  const today = new Date(); // Get the current date
  const lastDay = new Date(today); // Create a new date object for the current date

  // Add 6 days to the current date
  lastDay.setDate(today.getDate() + 7);

  return lastDay;
}

function getPreviousDay() {
  const today = new Date(); // Get the current date
  const previousDay = new Date(today); // Create a new date object for the current date

  // Subtract one day from the current date
  previousDay.setDate(today.getDate() - 1);

  return previousDay;
}


const Helpers = {
  logTrace,
  validateEmail,
  removeWhiteSpace,
  removeDuplicateTimestamps,
  isAfterReservationLimit,
  getLastDay,
  getPreviousDay
};


export default Helpers;
