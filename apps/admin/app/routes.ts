import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/login", "routes/login.tsx"),
  route("/app", "routes/app/dashboard.tsx", [
    index("routes/app/home.tsx"),
    route("/app/talents", "routes/app/talents/layout.tsx", [
      index("routes/app/talents/index.tsx"),
      route("/app/talents/create", "routes/app/talents/create.tsx"),
      route("/app/talents/export", "routes/app/talents/export.tsx"),
      route("/app/talents/:talentId", "routes/app/talents/talent/layout.tsx", [
        index("routes/app/talents/talent/index.tsx"),
        route(
          "/app/talents/:talentId/delete",
          "routes/app/talents/talent/delete.ts"
        ),
        route(
          "/app/talents/:talentId/programs",
          "routes/app/talents/talent/programs.tsx"
        ),
        route(
          "/app/talents/:talentId/colabo-programs",
          "routes/app/talents/talent/colabo-programs.tsx"
        ),
        route(
          "/app/talents/:talentId/channels",
          "routes/app/talents/talent/channels/layout.tsx",
          [
            index("routes/app/talents/talent/channels/index.tsx"),
            route(
              "/app/talents/:talentId/channels/:channelId",
              "routes/app/talents/talent/channels/channel.tsx"
            ),
          ]
        ),
        route(
          "/app/talents/:talentId/edit",
          "routes/app/talents/talent/edit.tsx"
        ),
      ]),
    ]),
    route("/app/programs", "routes/app/programs/layout.tsx", [
      index("routes/app/programs/index.tsx"),
      route(
        "/app/programs/:programId",
        "routes/app/programs/program/layout.tsx",
        [
          index("routes/app/programs/program/index.tsx"),
          route(
            "/app/programs/:programId/edit",
            "routes/app/programs/program/edit.tsx"
          ),
          route(
            "/app/programs/:programId/delete",
            "routes/app/programs/program/delete.ts"
          ),
          route(
            "/app/programs/:programId/colabo-talents",
            "routes/app/programs/program/colabo-talents.tsx"
          ),
        ]
      ),
    ]),
    route("/app/users", "routes/app/users/layout.tsx", [
      index("routes/app/users/index.tsx"),
      route("/app/users/:userId", "routes/app/users/user.tsx"),
    ]),
  ]),
  route("/auth/auth0", "routes/auth/auth0.ts"),
  route("/auth/auth0/callback", "routes/auth/auth0.callback.ts"),
  route("/auth/logout", "routes/auth/logout.ts"),
  route("/action/set-theme", "routes/action/set-theme.ts"),
] satisfies RouteConfig;
