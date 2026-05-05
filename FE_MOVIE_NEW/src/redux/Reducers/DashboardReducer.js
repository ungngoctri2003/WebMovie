import {
  SET_USER_STATISTICS,
  SET_TICKET_REVENUE,
  SET_COMBO_STATISTICS,
  SET_FEEDBACK_STATISTICS,
  SET_POINT_TRANSACTIONS,
  SET_CINEMA_STATISTICS,
  SET_TOP_BUYING_USERS,
  SET_TOP_COMBO_BUYERS,
} from "../Types/DashBoardType";

const initialState = {
  userStatistics: {},
  ticketRevenue: {},
  comboStatistics: {},
  feedbackStatistics: {},
  pointTransactions: {},
  cinemaStatistics: {},
  topBuyingUsers: [],
  topComboBuyers: [],
};

export default (state = initialState, action) => {
  switch (action.type) {
    case SET_USER_STATISTICS:
      return { ...state, userStatistics: action.payload };

    case SET_TICKET_REVENUE:
      return { ...state, ticketRevenue: action.payload };

    case SET_COMBO_STATISTICS:
      return { ...state, comboStatistics: action.payload };

    case SET_FEEDBACK_STATISTICS:
      return { ...state, feedbackStatistics: action.payload };

    case SET_POINT_TRANSACTIONS:
      return { ...state, pointTransactions: action.payload };

    case SET_CINEMA_STATISTICS:
      return { ...state, cinemaStatistics: action.payload };

    case SET_TOP_BUYING_USERS:
      return { ...state, topBuyingUsers: action.payload };

    case SET_TOP_COMBO_BUYERS:
      return { ...state, topComboBuyers: action.payload };

    default:
      return state;
  }
};
