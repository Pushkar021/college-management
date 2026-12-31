# Student Assignment Platform

Faculty publish assignments and review PDF submissions. Students can see upcoming deadlines, submit their work and check whether a submission was checked or rejected.

| Stage | Faculty | Students |
| --- | --- | --- |
| Course setup | Create a course with a title and description | Enroll in a course |
| Assignment | Set a deadline and attach instructions | Open the assignment and download the attachment |
| Review | Open submitted PDFs and mark them checked or rejected | Track the status of each submission |

## Project structure

- **[frontend](frontend)** — Next.js 15, React 19 and TypeScript. The interface includes sign-up, email verification and course dashboards.
- **[backend](backend)** — Node.js and Express. The API uses MongoDB through Mongoose, JWT for authentication, SendGrid for email and Cloudinary for file storage.

## Run locally

Install Git, Node.js and npm. Have a MongoDB connection, a Cloudinary account and a verified SendGrid sender ready.

```sh
git clone https://github.com/Pushkar021/college-management.git
cd college-management/backend
npm install
```

Create a local **backend/.env** file. Replace the placeholders with your development settings. Use the port expected by the frontend's API calls.

```dotenv
PORT=<api-port>
MONGO_CONNECTION_STRING=mongodb://127.0.0.1:27017/college_management
JWTSECRET=<random-local-secret>
CLOUDINARY_CLOUD_NAME=<cloud-name>
CLOUDINARY_API_KEY=<cloudinary-key>
CLOUDINARY_API_SECRET=<cloudinary-secret>
SG_API_KEY=<sendgrid-key>
SG_SENDER_NAME=<sender-name>
SG_SENDER_EMAIL=<verified-email>
```

Keep credentials out of Git. From the backend directory, start the API with `node app.js`.

In a second terminal, start the web app from the repository root.

```sh
cd frontend
npm install
npm run dev
```

Open the local URL printed by Next.js, usually [localhost:3000](http://localhost:3000).

## Try the assignment workflow

1. Use a faculty account to create a test course and publish an assignment with a future deadline.
2. In a separate browser profile, enroll a student account and upload a sample PDF.
3. Review the PDF as faculty, then refresh the student view to check the updated status.

## My contributions

I built the assignment management application across the frontend and backend, including the student and faculty dashboards, role-based access and PDF submission workflow. You can follow my changes from the [upload routes](https://github.com/Pushkar021/college-management/commit/5d69102) and [PDF retrieval](https://github.com/Pushkar021/college-management/commit/0ae4349) to the [frontend upload form](https://github.com/Pushkar021/college-management/commit/be9d5c1). I also documented the [local setup and review workflow](https://github.com/Pushkar021/college-management/commit/0465e83).

## Contributing

See the [contribution guide](CONTRIBUTING.md) for local checks and pull request instructions. This repository is a fork of [srishtiahuja26/college-management](https://github.com/srishtiahuja26/college-management).
