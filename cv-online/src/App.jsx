import React, { useEffect, useState } from "react";
import {
  AppBar, Toolbar, Typography, Button, Container, Card, CardContent,
  Avatar, Box, Grid, Chip, TextField, Paper
} from "@mui/material";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import fotoAku from "./assets/adellia.png";

function Navbar() {
  return (
    <AppBar position="sticky" sx={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(10px)", color: "#d63384", boxShadow: 2 }}>
      <Toolbar>
        <Typography variant="h5" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          ✨ Curriculum Vitae ✨
        </Typography>
        {["Home", "About", "Portfolio", "Contact"].map((menu) => (
          <Button
            key={menu}
            component={Link}
            to={menu === "Home" ? "/" : `/${menu.toLowerCase()}`}
            sx={{ color: "#4a154b", fontWeight: "bold" }}
          >
            {menu}
          </Button>
        ))}
      </Toolbar>
    </AppBar>
  );
}

function Home() {
  const [quote, setQuote] = useState("Loading...");

  useEffect(() => {
    fetch("https://dummyjson.com/quotes/random")
      .then((res) => res.json())
      .then((data) => setQuote(data.quote))
      .catch(() => setQuote("Terus belajar, terus berkembang."));
  }, []);

  return (
    <Box sx={{
      minHeight: "90vh",
      background: "linear-gradient(135deg,#ffe4f1,#fff5fb,#f8d7ff)",
      py: 8,
      position: "relative",
      overflow: "hidden"
    }}>
      <Box className="float love1">💖</Box>
      <Box className="float love2">🌸</Box>
      <Box className="float love3">✨</Box>

      <Container>
        <Grid container spacing={5} alignItems="center">
          <Grid item xs={12} md={5} sx={{ textAlign: "center" }}>
            <Box className="profile-wrap">
              <Avatar
                src={fotoAku}
                sx={{
                  width: 240,
                  height: 240,
                  mx: "auto",
                  border: "8px solid white",
                  boxShadow: "0 15px 40px rgba(214,51,132,.35)"
                }}
              />
              <Box className="crown">👑</Box>
            </Box>
          </Grid>

          <Grid item xs={12} md={7}>
            <Typography variant="h6">Halo, saya 👋</Typography>
            <Typography variant="h3" sx={{ fontWeight: "bold", color: "#d63384" }}>
              Adellia Widiasih Ningrum
            </Typography>

            <Chip label="Mahasiswa Informatika 💗" sx={{ mt: 2, bgcolor: "white", color: "#d63384", fontWeight: "bold" }} />

            <Typography sx={{ mt: 3, fontSize: 18, maxWidth: 650 }}>
              Saya memiliki minat dalam pengembangan website, desain UI/UX,
              dan teknologi digital. Website ini dibuat menggunakan React JS,
              Material UI, Routing, Hooks, dan External API.
            </Typography>

            <Box sx={{ mt: 3 }}>
              {["HTML", "CSS", "JavaScript", "React JS", "Material UI", "API"].map((skill) => (
                <Chip key={skill} label={skill} sx={{ mr: 1, mb: 1, bgcolor: "#f06292", color: "white" }} />
              ))}
            </Box>

            <Button variant="contained" sx={{
              mt: 3, mr: 2, bgcolor: "#ec407a", borderRadius: 8,
              px: 4, "&:hover": { bgcolor: "#d81b60", transform: "scale(1.05)" }
            }}>
              Download CV
            </Button>

            <Button variant="outlined" component={Link} to="/contact" sx={{
              mt: 3, borderColor: "#ec407a", color: "#ec407a",
              borderRadius: 8, px: 4
            }}>
              Hubungi Saya
            </Button>
          </Grid>
        </Grid>

        <Paper sx={{
          mt: 7, p: 4, borderRadius: 5,
          background: "rgba(255,255,255,.75)",
          border: "1px solid #f8bbd0",
          boxShadow: "0 12px 35px rgba(236,64,122,.18)"
        }}>
          <Typography variant="h6" sx={{ color: "#d63384", fontWeight: "bold" }}>
            ❝ Quote dari External API 💕
          </Typography>
          <Typography sx={{ mt: 2, fontStyle: "italic", fontSize: 18 }}>
            "{quote}"
          </Typography>
        </Paper>
      </Container>
    </Box>
  );
}

function About() {
  return (
    <Box sx={{ py: 7, background: "#fff7fb" }}>
      <Container>
        <Typography variant="h4" align="center" sx={{ fontWeight: "bold", color: "#4a154b" }}>
          Tentang Saya ♡
        </Typography>

        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid item xs={12} md={6}>
            <Card className="cute-card">
              <CardContent>
                <Typography sx={{ fontSize: 18 }}>
                  Saya adalah mahasiswa yang suka belajar teknologi,
                  khususnya pengembangan web. Saya senang membuat tampilan
                  website yang menarik, rapi, dan mudah digunakan.
                </Typography>

                <Typography variant="h6" sx={{ mt: 3, color: "#d63384" }}>
                  Pendidikan
                </Typography>
                <Typography>Universitas Insan Cita Indonesia</Typography>

                <Typography variant="h6" sx={{ mt: 3, color: "#d63384" }}>
                  Jurusan
                </Typography>
                <Typography>Informatika</Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card className="cute-card">
              <CardContent>
                <Typography variant="h6" sx={{ color: "#d63384", mb: 2 }}>
                  Skill Saya
                </Typography>
                <Grid container spacing={2}>
                  {["HTML", "CSS", "JavaScript", "React JS", "Material UI", "GitHub"].map((item) => (
                    <Grid item xs={6} sm={4} key={item}>
                      <Card className="skill-card">
                        <Typography sx={{ fontSize: 30 }}>💗</Typography>
                        <Typography>{item}</Typography>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function Portfolio() {
  const projects = [
    ["Website CV Online", "CV pribadi menggunakan React JS dan Material UI."],
    ["Website Portfolio", "Menampilkan karya dan project pribadi saya."],
    ["API Quote App", "Mengambil data quote dari external API."]
  ];

  return (
    <Box sx={{ py: 7, background: "linear-gradient(180deg,#fff,#ffe4f1)" }}>
      <Container>
        <Typography variant="h4" align="center" sx={{ fontWeight: "bold", color: "#4a154b" }}>
          Project Saya 💕
        </Typography>

        <Grid container spacing={3} sx={{ mt: 3 }}>
          {projects.map((project, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card className="project-card">
                <Box sx={{
                  height: 150,
                  background: "linear-gradient(135deg,#f8bbd0,#f48fb1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 55
                }}>
                  {index === 0 ? "💻" : index === 1 ? "🎨" : "⚡"}
                </Box>
                <CardContent>
                  <Typography variant="h6" sx={{ fontWeight: "bold", color: "#d63384" }}>
                    {project[0]}
                  </Typography>
                  <Typography sx={{ mt: 1 }}>{project[1]}</Typography>
                  <Button sx={{ mt: 2, color: "#ec407a" }}>Lihat Detail →</Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function Contact() {
  return (
    <Box sx={{ py: 7, background: "#fff7fb" }}>
      <Container>
        <Typography variant="h4" align="center" sx={{ fontWeight: "bold", color: "#4a154b" }}>
          Hubungi Saya ♡
        </Typography>

        <Grid container spacing={4} sx={{ mt: 2 }}>
          <Grid item xs={12} md={5}>
            <Card className="cute-card">
              <CardContent>
                <TextField fullWidth label="Nama Lengkap" sx={{ mb: 2 }} />
                <TextField fullWidth label="Email" sx={{ mb: 2 }} />
                <TextField fullWidth label="Pesan" multiline rows={4} sx={{ mb: 2 }} />
                <Button fullWidth variant="contained" sx={{ bgcolor: "#ec407a", borderRadius: 3 }}>
                  Kirim Pesan 💌
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={7}>
            <Card className="cute-card">
              <CardContent>
                <Typography variant="h5" sx={{ color: "#d63384", fontWeight: "bold" }}>
                  Let's Connect!
                </Typography>
                <Typography sx={{ mt: 2 }}>Email: adelliawn123@gmail.com</Typography>
                <Typography>Instagram: @wnadellia_</Typography>
                <Typography sx={{ mt: 3 }} variant="h6">Video Penjelasan</Typography>
                <iframe
                  width="100%"
                  height="300"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="Video Penjelasan"
                  allowFullScreen
                  style={{ borderRadius: 16, border: "none", marginTop: 12 }}
                />
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function App() {
  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
        }

        .float {
          position: absolute;
          font-size: 36px;
          animation: floatMove 4s ease-in-out infinite;
          opacity: .8;
        }

        .love1 { top: 120px; left: 8%; }
        .love2 { top: 250px; right: 10%; animation-delay: 1s; }
        .love3 { bottom: 120px; left: 45%; animation-delay: 2s; }

        @keyframes floatMove {
          0% { transform: translateY(0); }
          50% { transform: translateY(-25px); }
          100% { transform: translateY(0); }
        }

        .profile-wrap {
          position: relative;
          display: inline-block;
          animation: popIn 1s ease;
        }

        .crown {
          position: absolute;
          top: -35px;
          left: 25px;
          font-size: 55px;
          transform: rotate(-20deg);
          animation: floatMove 3s infinite;
        }

        @keyframes popIn {
          from { transform: scale(.7); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }

        .cute-card {
          border-radius: 28px !important;
          box-shadow: 0 12px 35px rgba(236,64,122,.18) !important;
          border: 1px solid #f8bbd0;
          transition: .3s;
        }

        .cute-card:hover,
        .project-card:hover,
        .skill-card:hover {
          transform: translateY(-8px);
        }

        .skill-card {
          text-align: center;
          padding: 18px;
          border-radius: 20px !important;
          background: #fff !important;
          box-shadow: 0 8px 20px rgba(236,64,122,.15) !important;
          transition: .3s;
        }

        .project-card {
          border-radius: 24px !important;
          overflow: hidden;
          box-shadow: 0 12px 30px rgba(236,64,122,.20) !important;
          transition: .3s;
        }
      `}</style>

      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;