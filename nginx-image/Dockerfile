FROM nginx:alpine

# Replace the default configuration with our custom one.
COPY default.conf /etc/nginx/conf.d/default.conf

# Copy the image(s) into the container using a relative path.
COPY ./image /usr/share/nginx/html/image
