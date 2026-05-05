import { dashboardService } from "../../services/DashboardService";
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
import { DISPLAY_LOADING, HIDDEN_LOADING } from "../Types/LoadingType";
import { message } from "antd";

export const fetchUserStatistics = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: DISPLAY_LOADING });
      const result = await dashboardService.getUserStatistics();
      dispatch({ type: SET_USER_STATISTICS, payload: result.data });
      dispatch({ type: HIDDEN_LOADING });
    } catch (error) {
      dispatch({ type: HIDDEN_LOADING });
      message.error("Failed to fetch user statistics");
    }
  };
};

export const fetchTicketRevenue = (year, month) => {
  return async (dispatch) => {
    try {
      dispatch({ type: DISPLAY_LOADING });
      const result = await dashboardService.getTicketRevenue(year, month);
      dispatch({ type: SET_TICKET_REVENUE, payload: result.data });
      dispatch({ type: HIDDEN_LOADING });
    } catch (error) {
      dispatch({ type: HIDDEN_LOADING });
      message.error("Failed to fetch ticket revenue");
    }
  };
};

export const fetchComboStatistics = (year, month) => {
  return async (dispatch) => {
    try {
      dispatch({ type: DISPLAY_LOADING });
      const result = await dashboardService.getComboStatistics(year, month);
      dispatch({ type: SET_COMBO_STATISTICS, payload: result.data });
      dispatch({ type: HIDDEN_LOADING });
    } catch (error) {
      dispatch({ type: HIDDEN_LOADING });
      message.error("Failed to fetch combo statistics");
    }
  };
};

export const fetchFeedbackStatistics = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: DISPLAY_LOADING });
      const result = await dashboardService.getFeedbackStatistics();
      dispatch({ type: SET_FEEDBACK_STATISTICS, payload: result.data });
      dispatch({ type: HIDDEN_LOADING });
    } catch (error) {
      dispatch({ type: HIDDEN_LOADING });
      message.error("Failed to fetch feedback statistics");
    }
  };
};

export const fetchPointTransactions = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: DISPLAY_LOADING });
      const result = await dashboardService.getPointTransactions();
      dispatch({ type: SET_POINT_TRANSACTIONS, payload: result.data });
      dispatch({ type: HIDDEN_LOADING });
    } catch (error) {
      dispatch({ type: HIDDEN_LOADING });
      message.error("Failed to fetch point transactions");
    }
  };
};

export const fetchCinemaStatistics = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: DISPLAY_LOADING });
      const result = await dashboardService.getCinemaStatistics();
      dispatch({ type: SET_CINEMA_STATISTICS, payload: result.data });
      dispatch({ type: HIDDEN_LOADING });
    } catch (error) {
      dispatch({ type: HIDDEN_LOADING });
      message.error("Failed to fetch cinema statistics");
    }
  };
};

export const fetchTopBuyingUsers = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: DISPLAY_LOADING });
      const result = await dashboardService.getTopBuyingUsers();
      dispatch({ type: SET_TOP_BUYING_USERS, payload: result.data });
      dispatch({ type: HIDDEN_LOADING });
    } catch (error) {
      dispatch({ type: HIDDEN_LOADING });
      message.error("Failed to fetch top buying users");
    }
  };
};

export const fetchTopComboBuyers = () => {
  return async (dispatch) => {
    try {
      dispatch({ type: DISPLAY_LOADING });
      const result = await dashboardService.getTopComboBuyers();
      dispatch({ type: SET_TOP_COMBO_BUYERS, payload: result.data });
      dispatch({ type: HIDDEN_LOADING });
    } catch (error) {
      dispatch({ type: HIDDEN_LOADING });
      message.error("Failed to fetch top combo buyers");
    }
  };
};
