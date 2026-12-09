# base
FROM node:22-bookworm-slim AS base

WORKDIR /app

# development
FROM base AS development

ENV NODE_ENV=development

# install client dependencies
COPY package*.json ./
RUN npm install

# copy client source files
COPY . .

EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]

# build
FROM base AS build

ARG VITE_API_URL=/api
ENV VITE_API_URL=$VITE_API_URL

# install client dependencies cleanly
COPY package*.json ./
RUN npm ci

# copy source and build static bundle
COPY . .
RUN npm run build

# production
FROM nginx:alpine AS production

# remove default nginx config and copy spa config
RUN rm -f /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf

# copy compiled frontend assets
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# health check on nginx static server
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:80/ || exit 1

CMD ["nginx", "-g", "daemon off;"]
