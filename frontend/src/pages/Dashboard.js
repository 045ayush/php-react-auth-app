import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [user, setUser] = useState('');
  const [timeLeft, setTimeLeft] = useState(10);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await fetch('http://localhost:8000/dashboard.php', {
          credentials: 'include'
        });

        if (response.ok) {
          const data = await response.json();
          setUser(data.user);
        } else {
          const data = await response.json();
          if (data.error === 'Session expired') {
            alert('Session expired! Please login again.');
          }
          navigate('/login');
        }
      } catch (err) {
        navigate('/login');
      }
    };

    checkAuth();
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          checkAuth();
          return 10;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await fetch('http://localhost:8000/logout.php', {
        method: 'POST',
        credentials: 'include'
      });
      navigate('/login');
    } catch (err) {
      navigate('/login');
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif'
    },
    card: {
      background: 'white',
      padding: '40px',
      borderRadius: '10px',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
      textAlign: 'center',
      minWidth: '300px'
    },
    title: {
      color: '#333',
      fontSize: '28px',
      fontWeight: 'bold',
      marginBottom: '30px'
    },
    button: {
      padding: '12px 30px',
      background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Welcome, {user}</h2>
        <p style={{ textAlign: 'center', color: '#666', marginBottom: '20px' }}>
          Your session times out in {timeLeft} seconds
        </p>
        <button onClick={handleLogout} style={styles.button}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;