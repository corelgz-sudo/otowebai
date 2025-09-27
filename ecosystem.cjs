module.exports = { apps: [{
  name: "otowebai",
  script: "node_modules/next/dist/bin/next",
  args: "start -p 3003",
  env: { NODE_ENV: "production", NEXT_TELEMETRY_DISABLED: "1" }
}]}
