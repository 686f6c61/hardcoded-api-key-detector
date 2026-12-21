FROM node:24-alpine@sha256:deb5d6677935319519001805859a80efb24b45a7e9e291f574809f3b938eba6f AS build
WORKDIR /app/landing

# Build-time public identifier de GlitchTip. Se recibe desde Coolify.
ARG VITE_GLITCHTIP_DSN
ENV VITE_GLITCHTIP_DSN=$VITE_GLITCHTIP_DSN

COPY landing/package*.json ./
RUN npm ci
COPY landing/ .
RUN npm run build

FROM nginx/nginx-unprivileged:alpine@sha256:7ed6972cf804e680256d3dabe6e60e74eb47ea5ca385e9bb82e49d534cc9d6c5
USER root
COPY --from=build /app/landing/dist /usr/share/nginx/html
COPY default.conf /etc/nginx/conf.d/default.conf
RUN chown -R 101:101 /usr/share/nginx/html /etc/nginx/conf.d/default.conf \
  && chmod -R a+rX /usr/share/nginx/html \
  && chmod a+r /etc/nginx/conf.d/default.conf
USER 101
EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]
