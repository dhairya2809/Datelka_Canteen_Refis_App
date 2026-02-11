import {
  BOOKING_DATA,
  COMPANY_DATA,
  CURRENT_LANG,
  EMPLOYEE_DATA,
  INTERNET_STATE,
  IS_LOGGED_IN,
  MODAL_DATA,
  RESERVATION_DATA,
  SHOW_LANG_MODAL,
  USER_CREDENTIALS,
  VERIFICATION_TOKEN,
} from '../types';

const initialState = {
  internetState: true,
  employeeData: {},
  companyData: {},
  verificationToken: '',
  isLoggedIn: false,
  userCredentials: {},
  showLangModal: false,
  currentLang: '',
  modalData: {},
  reservationData: {},
  bookingData: {},
};

const CommanReducer = (
  state = initialState,
  action: {type: any; payload: any},
) => {
  switch (action.type) {
    case INTERNET_STATE:
      return {
        ...state,
        internetState: action.payload,
      };
    case EMPLOYEE_DATA:
      return {
        ...state,
        employeeData: action.payload,
      };
    case COMPANY_DATA:
      return {
        ...state,
        companyData: action.payload,
      };
    case VERIFICATION_TOKEN:
      return {
        ...state,
        verificationToken: action.payload,
      };
    case IS_LOGGED_IN:
      return {
        ...state,
        isLoggedIn: action.payload,
      };
    case USER_CREDENTIALS:
      return {
        ...state,
        userCredentials: action.payload,
      };
    case SHOW_LANG_MODAL:
      return {
        ...state,
        showLangModal: action.payload,
      };
    case CURRENT_LANG:
      return {
        ...state,
        currentLang: action.payload,
      };
    case MODAL_DATA:
      return {
        ...state,
        modalData: action.payload,
      };
    case RESERVATION_DATA:
      return {
        ...state,
        reservationData: action.payload,
      };
    case BOOKING_DATA:
      return {
        ...state,
        bookingData: action.payload,
      };
    default:
      return state;
  }
};

export default CommanReducer;
