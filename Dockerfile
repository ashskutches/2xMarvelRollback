# 2XKO Marvel log server (server/logs.mjs) - Railway builds this from the repo root
FROM oven/bun:1.4.4
WORKDIR /app
COPY server/logs.mjs ./logs.mjs
ENV PORT=3000 DATA_DIR=/data
EXPOSE 3000
CMD ["bun", "run", "logs.mjs"]
