# REALUX

## Overview
REALUX is a full-stack web application developed using the MVC architectural pattern. It combines Node.js, Express, JavaScript, HTML, CSS, MongoDB, and SQL to deliver a robust and scalable solution. The application features client-side and server-side validation, secure user authentication with hashing and salting, session management, RESTful APIs, and geolocation services using Mapbox. The UI is built with Bootstrap for responsive design, and the project is deployed on Render.

## Features
- MVC architecture for clean code organization
- Node.js and Express backend
- MongoDB with Mongo Atlas for cloud database storage
- Usage of SQL through Express router integration
- Secure authentication using session management with hashing and salting of passwords
- Client-side and server-side input validation to enhance security and user experience
- RESTful APIs for smooth client-server communication
- Middleware functions for request handling and security
- Geolocation features integrated with Mapbox API for mapping capabilities
- Responsive and user-friendly UI designed with Bootstrap
- Deployed and hosted on Render cloud platform

## Technologies Used
- **Backend:** Node.js, Express.js
- **Frontend:** JavaScript, HTML, CSS, Bootstrap
- **Database:** MongoDB, Mongo Atlas, SQL
- **Authentication:** Sessions, Hashing, Salting
- **APIs:** RESTful APIs, Mapbox Geocoding API
- **Others:** Express Router, Middleware, Client-side and Server-side Validation
- **Deployment:** Render

## Getting Started

### Prerequisites
Make sure you have the following installed on your development machine:
- Node.js (v12+)
- MongoDB or access to Mongo Atlas cloud database
- SQL Database (if applicable)
- npm package manager

### Installation
1. Clone the repository: git clone https://github.com/Omkarlaxmansurvase/REALUX.git
2. Navigate into the project directory
3. Install dependencies
4. Configure environment variables:
- Create a `.env` file in the root directory.
- Add your MongoDB Atlas connection string, session secret, Mapbox token, and any other necessary credentials.

5. Start the application locally
6. Open your browser and visit `http://localhost:3000` to view the app.


## Usage

- Register and login securely with session management.
- Use various features powered by REST APIs.
- View and interact with maps using the integrated Mapbox geolocation.
- Perform CRUD operations with the MongoDB and SQL databases.

## Security

- Passwords are hashed and salted before being stored to enhance security.
- Sessions are used to maintain user authentication state.
- Client-side and server-side validation enforce correct and safe data inputs.
- Middleware protects routes to prevent unauthorized access.

## Deployment

This project is deployed and hosted on [Render](https://render.com).

## Live Demo

Check out the live version of REALUX deployed on Render:

[https://realux.onrender.com](https://realux.onrender.com)

## Project Link

To view or contribute to the project, visit the GitHub repository:

[REALUX GitHub Repository](https://github.com/Omkarlaxmansurvase/REALUX)

## Contributing

Contributions are welcome! Please fork the repository and create a pull request.

## License

This project does not currently specify a license.

## Contact

For any questions or feedback, please open an issue on GitHub or contact the repository owner.




