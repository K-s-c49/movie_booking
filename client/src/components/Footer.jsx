const Footer = () => {
  return (
    <footer style={{ background: '#0f172a', color: '#cbd5f5', padding: '2rem 0' }}>
      <div className="container" style={{ textAlign: 'center', fontSize: '0.9rem' }}>
        © {new Date().getFullYear()} MovieTix. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;

