import { Link, Outlet } from "react-router-dom";
import { useContext } from "react";
import { ColorModeContext } from "./ThemeContext.jsx";
import { AppBar, Toolbar, Typography, Button, Container } from "@mui/material";

export default function App() {
  const colorMode = useContext(ColorModeContext);

  return (
    <>
      {/* AppBar з кнопкою перемикання теми */}
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Lab 2 – React SPA
          </Typography>
          <Button color="inherit" onClick={colorMode.toggleColorMode}>
            Toggle Theme
          </Button>
        </Toolbar>
      </AppBar>

      {/* Навігація */}
      <Container sx={{ paddingY: 3 }}>
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
          <Link to="/users">Users</Link>
        </nav>

        {/* Рендер сторінок */}
        <Outlet />
      </Container>
    </>
  );
}
