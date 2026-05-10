//We are using PrivateRoute to protect routes that require authentication.
// If the user is not authenticated, they will be redirected to the login page.


//This is custom hook for authentication logic.
// import { useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const useAuth = () => {
//   const navigate = useNavigate();
//   const isAuthenticated = false;

//   useEffect(() => {
//     if (!isAuthenticated) {
//       navigate('api/users/login');
//     }
//   }, [isAuthenticated, navigate]);

//   return isAuthenticated;
// };

// export default useAuth;


// const isAuthenticated = false; /* your authentication check here */// e.g., check for a token in local storage

// navigate("/home");              // go to /home
// navigate(-1);                   // go back (like browser back button)
// navigate("/login", { replace: true });  // replace history (user can’t go back)
// navigate("/profile", { state: { userId: 123 } }); // pass state
// <Navigate to="/login" replace />


// The best way is <PrivateRoute> for protecting routes, but if you want to redirect from a component, you can use the `useNavigate` hook from `react-router-dom` as shown above.

// This hook checks if the user is authenticated and redirects them to the login page if they are not. You can replace the `isAuthenticated` variable with your actual authentication logic, such as checking for a token in local storage or a global state management solution like Redux or Context API.


// Feature	                Custom Hook (useAuth)	                            Private Route Component (PrivateRoute)
// Purpose	            To reuse stateful logic in components.	            To control conditional rendering and navigation at the routing level.
// Type	                A JavaScript function.	                                     A React component.
// Integration	           Used inside a functional component.	                     Used as a wrapper in your routing configuration.
// Action	        Manages state and can trigger side effects like redirection.	Decides which component to render (children or <Navigate>).
// Best For	Reusable logic for complex tasks (e.g., managing user sessions, fetching data).	Protecting routes and ensuring a user can't access a page without permission.