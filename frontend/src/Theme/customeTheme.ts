import { createTheme } from "@mui/material";

const customeTheme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#21513e" },
    secondary: { main: "#e6ece6" },
    background: { default: "#f8f9f6", paper: "#ffffff" },
    text: { primary: "#19251e", secondary: "#59675e" },
  },
  shape: { borderRadius: 10 },
  typography: { fontFamily: '"Segoe UI", system-ui, sans-serif', button: { textTransform: "none", fontWeight: 600 } },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});

export default customeTheme;
