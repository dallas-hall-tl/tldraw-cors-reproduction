# CORS Error Reproduction

This project demonstrates CORS issues when adding images to TLDraw using images that are served from a separate origin after redirect.

## Architecture

- **React App**: Standard Vite React app with TLDraw
- **NGINX Reverse Proxy**: Acts as a reverse proxy for the React app on port 8080, except for `/image` routes
- **Image Server**: Serves static images on port 8081 with CORS headers

## Setup Instructions

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)

### Running with Docker

1. Clone the repository:
```bash
git clone <repository-url>
cd cors-error-reproduction
```

2. Build and React app:
```bash
npm i && npm run dev
```

3. Build and start all services:
```bash
docker-compose up --build
```

3. Access the application:
   - Main app: http://localhost:8080 (:important: access the application through the main app and NOT on port 3000)



## How it Works

1. The NGINX server on port 8080 acts as a reverse proxy:
   - All requests except `/image/*` are forwarded to the React app on port 3000
   - Requests to `/image/*` are redirected to the image server on port 8081

2. The React app loads two images from `http://localhost:8080/image/`
  - Non-animated, to demonstrate the issue: `http://localhost:8080/image/normal.png`
  - Animated, to show the difference between `crossorigin: "anonymous"` and not setting `crossorigin`: `http://localhost:8080/image/cross-origin.png`

3. When you click "Export Image", the app attempts to save the TLDraw as a PNG file.

## Testing CORS Issues

The setup is designed to reproduce CORS issues that can occur when:
- Cross-origin redirects are involved, but the first call is to the same origin, and the browser does not include `origin` in the request headers.

You can verify this behavior by inspecting the network requests in your browser's developer tools when clicking "Export Image," and comparing the behavior of `normal.png` and `cross-origin.png`.

## Description of the problem

1. When TLDraw adds the `normal.png` to the TLDraw surface, the `crossorigin` property is not set.
2. When the browser first makes a request for the `normal.png`, it does not include the `origin` request header, leading to the image server to responde without the `Access-Control-Allow-Origin` header.
3. The browser caches the response as an "opaque" request, without the `Access-Control-Allow-Origin` header.
4. When TLDraw attempts to call `fetch()` on the `normal.png`, it receives a cached opaque response without the `Access-Control-Allow-Origin` header, causing the CORS error.
