import { ADD_PROFILE } from "./profileTypes.js";
import { REMOVE_PROFILE } from "./profileTypes.js";
import { CALCULATE_AVERAGE_AGE } from "./profileTypes.js";

const initialState = {
  profiles: [],
  averageAge: 0,
};

export const profileReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_PROFILE:
      return {
        ...state,
        profiles: [...state.profiles, action.payload],
      };
    case REMOVE_PROFILE:
      return {
        ...state,
        profiles: state.profiles.filter(profile => profile.id !== action.payload),
      };
    case CALCULATE_AVERAGE_AGE:
      const totalAge = state.profiles.reduce((sum, profile) => sum + profile.age, 0);
      const averageAge = state.profiles.length > 0 ? totalAge / state.profiles.length : 0;
      return {
        ...state,
        averageAge,
      };
    default:
      return state;
  }
};

