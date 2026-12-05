FROM node:latest AS build
COPY package*.json .
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
RUN rm -rf /usr/share/nginx/html/*
COPY --from=build dist/ /usr/share/nginx/html
EXPOSE 80