import { ADD_PROFILE  } from "./profileTypes.js";
import { REMOVE_PROFILE } from "./profileTypes.js";
import { CALCULATE_AVERAGE_AGE } from "./profileTypes.js";

export const addProfile = (profile) => {
  return {
    type: ADD_PROFILE,
    payload: profile,
  };
};

export const removeProfile = (id) => {
  return {
    type: REMOVE_PROFILE,
    payload: id,
  };
};

export const calculateAverageAge = () => {
  return {
    type: CALCULATE_AVERAGE_AGE,
  };
};