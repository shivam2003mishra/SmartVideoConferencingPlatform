// import * as React from 'react';
// import Avatar from '@mui/material/Avatar';
// import Button from '@mui/material/Button';
// import CssBaseline from '@mui/material/CssBaseline';
// import TextField from '@mui/material/TextField';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import Checkbox from '@mui/material/Checkbox';
// import Link from '@mui/material/Link';
// import Paper from '@mui/material/Paper';
// import Box from '@mui/material/Box';
// import Grid from '@mui/material/Grid';
// import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
// import Typography from '@mui/material/Typography';
// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { AuthContext } from '../contexts/AuthContext';
// import { Snackbar } from '@mui/material';
// import "./authentication.css";



// // TODO remove, this demo shouldn't need to reset the theme.

// const defaultTheme = createTheme();

// export default function Authentication() {

    

//     const [username, setUsername] = React.useState();
//     const [password, setPassword] = React.useState();
//     const [name, setName] = React.useState();
//     const [error, setError] = React.useState();
//     const [message, setMessage] = React.useState();


//     const [formState, setFormState] = React.useState(0);

//     const [open, setOpen] = React.useState(false)


//     const { handleRegister, handleLogin } = React.useContext(AuthContext);

//     let handleAuth = async () => {
//         try {
//             if (formState === 0) {

//                 let result = await handleLogin(username, password)


//             }
//             if (formState === 1) {
//                 let result = await handleRegister(name, username, password);
//                 console.log(result);
//                 setUsername("");
//                 setMessage(result);
//                 setOpen(true);
//                 setError("")
//                 setFormState(0)
//                 setPassword("")
//             }
//         } catch (err) {

//             console.log(err);
//             let message = (err.response.data.message);
//             setError(message);
//         }
//     }


//     return (
//         <ThemeProvider theme={defaultTheme}>
//            <Grid container component="main" className="authContainer" justifyContent="center" alignItems="center">
//   <CssBaseline />

//   <Grid
//     item
//     xs={false}
//     sm={4}
//     md={7}
//     className="authImage"
//   />

//   <Grid
//     item
//     xs={12}
//     sm={8}
//     md={5}
//     component={Paper}
//     elevation={6}
//     square
//     className="authPaper"
//   >
//     <Box className="authBox">
//       <Avatar className="authAvatar">
//         <LockOutlinedIcon />
//       </Avatar>

//       <div className="authToggle">
//         <Button
//           variant={formState === 0 ? "contained" : ""}
//           onClick={() => setFormState(0)}
//         >
//           Sign In
//         </Button>
//         <Button
//           variant={formState === 1 ? "contained" : ""}
//           onClick={() => setFormState(1)}
//         >
//           Sign Up
//         </Button>
//       </div>

//       <Box component="form" noValidate className="authForm">

//         {formState === 1 && (
//           <TextField
//             margin="normal"
//             required
//             fullWidth
//             label="Full Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//           />
//         )}

//         <TextField
//           margin="normal"
//           required
//           fullWidth
//           label="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//         />

//         <TextField
//           margin="normal"
//           required
//           fullWidth
//           label="Password"
//           type="password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <p className="authError">{error}</p>

//         <Button
//           type="button"
//           fullWidth
//           variant="contained"
//           className="authSubmit"
//           onClick={handleAuth}
//         >
//           {formState === 0 ? "Login" : "Register"}
//         </Button>

//       </Box>
//     </Box>
//   </Grid>
// </Grid>

//             <Snackbar

//                 open={open}
//                 autoHideDuration={4000}
//                 message={message}
//             />

//         </ThemeProvider>
//     );
// }




import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { AuthContext } from '../contexts/AuthContext';
import { Snackbar } from '@mui/material';
import "./authentication.css";

const defaultTheme = createTheme();

export default function Authentication() {

    const [username, setUsername] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [name, setName] = React.useState('');
    const [error, setError] = React.useState('');
    const [message, setMessage] = React.useState('');
    const [formState, setFormState] = React.useState(0);
    const [open, setOpen] = React.useState(false);
    const { handleRegister, handleLogin } = React.useContext(AuthContext);

    const handleAuth = async () => {
        try {
            if (formState === 0) {
                await handleLogin(username, password);
            } else {
                let result = await handleRegister(name, username, password);
                setMessage(result);
                setOpen(true);
                setError('');
                setFormState(0);
                setUsername('');
                setPassword('');
            }
        } catch (err) {
            setError(err.response?.data?.message || "Error");
        }
    };

    return (
        <ThemeProvider theme={defaultTheme}>
            <Grid container component="main" className="authContainer">
                <CssBaseline />

                <Grid item xs={12} sm={8} md={5} component={Paper} elevation={6} square className="authPaper">
                    <Box className="authBox">
                        <Avatar className="authAvatar">
                            <LockOutlinedIcon />
                        </Avatar>

                        <div className="authToggle">
                            <Button onClick={() => setFormState(0)} style={{ color: 'white' }} variant={formState === 0 ? "contained" : "text"}>
                                Sign In
                            </Button>
                            <Button onClick={() => setFormState(1)} style={{ color: 'white' }} variant={formState === 1 ? "contained" : "text"}>
                                Sign Up
                            </Button>
                        </div>

                        <Box component="form" noValidate className="authForm">
                            {formState === 1 && (
                                <TextField
                                    margin="normal"
                                    required
                                    fullWidth
                                    label="Full Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            )}
                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                label="Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                            />
                            <TextField
                                margin="normal"
                                required
                                fullWidth
                                label="Password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <p className="authError">{error}</p>

                            <Button
                                type="button"
                                fullWidth
                                className="authSubmit"
                                onClick={handleAuth}
                            >
                                {formState === 0 ? "Login" : "Register"}
                            </Button>
                        </Box>
                    </Box>
                </Grid>
            </Grid>

            <Snackbar
                open={open}
                autoHideDuration={4000}
                message={message}
            />
        </ThemeProvider>
    );
}