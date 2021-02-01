import { showMessage } from "./ERSAlerts";

export const INFORMATION = "info";
export const SUCCESS = "success";
export const WARNING = "warning";
export const ERROR = "error";

const notify = (message, severity, timeout) => {
  showMessage({ message, severity, timeout });
};

export default notify;
