# PR AI Studio

Responsive mobile + desktop AI video workspace.

## Features
- Text-to-video and image-to-video interface
- Seedance 2.5 and open-source model selection
- Duration, aspect ratio and quality controls
- Browser-local prompt history
- Server status and clear provider setup messages

## Run locally
1. Install Node.js 18 or newer.
2. Clone or download this repository.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and configure a provider only when you have its official API details.
5. Run `npm start` and open http://localhost:3000.

## Important: generation is not connected yet
The UI and backend scaffold are deployed as source code only. The API returns a clear setup error until a provider-specific adapter is implemented. Do not assume a provider endpoint or API schema.

### Seedance 2.5
Use an authorized provider that explicitly supports Seedance 2.5. Obtain its official API URL, request schema, job polling method and pricing. Keep credentials in server environment variables.

### Open-source models
Use a secured inference server (for example, a properly secured ComfyUI gateway) and implement its exact workflow adapter. GPU hosting may cost money.

## Public-launch checklist
Add authentication, secure image upload/storage, generation queue and polling, output storage, rate limiting, abuse prevention, HTTPS, privacy/retention policy, logging and provider-terms compliance.

Unlimited free hosted generation cannot be guaranteed. Never put API keys in browser code or commit a real .env file.
