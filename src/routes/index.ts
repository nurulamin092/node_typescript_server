import path from "path";
import addRoutes from "../helpers/RouteHandler";
import sendJson from "../helpers/sendJson";
import parseBody from "../helpers/parseBody";

addRoutes("GET", "/", (req, res) => {
  sendJson(res, 200, {
    message: "Hello form node js with typescript.... ",
    path: req.url,
  });
});

addRoutes("GET", "/api", (req, res) => {
  sendJson(res, 200, {
    message: "Health status ok",
    path: req.url,
  });
});

addRoutes("POST", "/api/user", async (req, res) => {
  const body = await parseBody(req);
  sendJson(res, 201, { success: true, data: body });
});
