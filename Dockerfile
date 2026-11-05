FROM nginx:stable-alpine

COPY index.html /usr/share/nginx/html/index.html
COPY calculator.js /usr/share/nginx/html/calculator.js
COPY planner.js /usr/share/nginx/html/planner.js

EXPOSE 80

COPY visualizer.js /usr/share/nginx/html/visualizer.js
COPY calculator.png /usr/share/nginx/html/calculator.png
