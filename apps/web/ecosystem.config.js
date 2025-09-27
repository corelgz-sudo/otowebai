module.exports = {
  apps: [
    {
      name: "otowebai",
      cwd: "/srv/apps/otowebai/apps/web",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000 -H 127.0.0.1",
      exec_mode: "fork",
      instances: 1,
      env: { NODE_ENV: "production" },
      out_file: "/srv/apps/otowebai/apps/web/.logs/out.log",
      error_file: "/srv/apps/otowebai/apps/web/.logs/error.log",
      merge_logs: true,
      autorestart: true,
      restart_delay: 3000,
      watch: false
    }
  ]
}
