import type { Dict } from "../core";
import home from "./home";
import profile from "./profile";
import credentials from "./credentials";
import startHere from "./start-here";
import misp from "./misp";
import xdr from "./xdr";
import soar from "./soar";
import soc from "./soc";
import capstone from "./capstone";
import extras from "./extras";

// Thai dictionary: key = hash of the English template (see lib/i18n/core.ts), value = Thai template.
// Technical terms stay in English (web-app, endpoint, dashboard, alert, log, script ...).
const th: Dict = { ...home, ...profile, ...credentials, ...startHere, ...misp, ...xdr, ...soar, ...soc, ...capstone, ...extras };

export default th;
