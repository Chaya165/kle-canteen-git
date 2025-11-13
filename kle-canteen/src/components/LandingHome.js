import React from 'react';
import { Link } from 'react-router-dom';

const LandingHome = () => {
  return (
    <div style={styles.container}>
      {/* Header Section */}
      <header style={styles.header}>
        <h1 style={styles.heading}>Welcome to KLE Canteen</h1>
        <nav style={styles.navLinks}>
          <Link to="/login" style={styles.navButton}>Login</Link>
          <Link to="/register" style={styles.navButton}>Register</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.overlay}></div>
      </section>

      {/* Content */}
      <main style={styles.mainContent}>
        <section style={styles.infoBox}>
          <h2>About Us</h2>
          <p>
          CanteenConnect aims to streamline the food ordering process within the KLETECH campus. We provide a convenient platform for students and staff to browse menus, place orders, and enjoy hassle-free pickups or deliveries. Our system prioritizes orders during exam times and offers dedicated features for canteen staff management.
          </p>
        </section>

        <section style={styles.infoBox}>
          <h2>Contact Us</h2>
          <p>Email: <a href="mailto:01fe23mca034@kletech.ac.in">Apoorva</a></p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: KLE College, Hubballi, Karnataka</p>
          <p>Email: <a href="mailto:01fe23mca039@kletech.ac.in">Chaya</a></p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: KLE College, Hubballi, Karnataka</p>
          <p>Email: <a href="mailto:01fe23mca041@kletech.ac.in">Swati</a></p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: KLE College, Hubballi, Karnataka</p>
        </section>
      </main>

      <footer style={styles.footer}>
        &copy; 2025 KLE Canteen. All rights reserved.
      </footer>
    </div>
  );
};

const styles = {
  container: {
    fontFamily: 'Segoe UI, sans-serif',
    margin: 0,
    padding: 0,
    backgroundColor: '#fff3e0',
    overflowX: 'hidden',
  },
  header: {
    backgroundColor: '#ffe0b2', // Light orange background
    color: '#d84315',
    padding: '1.2rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    boxShadow: '0 3px 8px rgba(0,0,0,0.1)',
  },
  heading: {
    fontSize: '2rem',
    fontWeight: '700',
    margin: 0,
    flex: 1,
    textAlign: 'center',
    textShadow: '1px 1px 2px rgba(0,0,0,0.15)',
    letterSpacing: '1px',
  },
  navLinks: {
    display: 'flex',
    gap: '1rem',
    flexShrink: 0,
  },
  navButton: {
    textDecoration: 'none',
    backgroundColor: '#ffffff',
    color: '#ef6c00',
    padding: '0.5rem 1rem',
    borderRadius: '6px',
    fontWeight: 'bold',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
  },
  hero: {
    backgroundImage: 'url("/college-bg.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '85vh',
    position: 'relative',
  },
  overlay: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0, 0, 0, 0.25)',
  },
  mainContent: {
    padding: '3rem 5%',
    backgroundColor: '#fff3e0',
    display: 'grid',
    gap: '2rem',
  },
  infoBox: {
    backgroundColor: '#ffe0b2',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  footer: {
    backgroundColor: '#ffe0b2',
    textAlign: 'center',
    padding: '1rem',
    fontSize: '14px',
    color: '#333',
    marginTop: '2rem',
  },
};

export default LandingHome;
