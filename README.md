# NAREDCO Mahi SkillHER landing page

React + Tailwind CSS, built with Vite. The copy lives in `src/content.js` and comes from the campaign video.

## Run it

Needs a current LTS version of Node.js.

    npm install
    npm run dev      # local preview
    npm run build    # production files in dist/

Upload the contents of `dist/` to any static web host.

## Required before launch: connect registrations

The form does not store anything by itself. Copy `.env.example` to `.env`, set
`VITE_REGISTRATION_ENDPOINT` to your backend, CRM or automation webhook, and rebuild.

The endpoint receives a JSON `POST`:

    { "name": "…", "phone": "+91…", "email": "…" }

It must answer with a 2xx status and allow the page's origin (CORS). Validate the
data again on the server and handle duplicates there. The confirmation appears only
after that 2xx reply; until an endpoint is set, visitors see an error instead.
