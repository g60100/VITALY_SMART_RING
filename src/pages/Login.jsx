import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import logo from '../assets/logo.png';

const Login = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    alert(`로그인 시도: ${userId}`);
  };

  const goToRegister = () => {
    navigate('/register');
  };

  return (
    <div style={styles.container}>
      <img src={logo} alt="Logo" style={styles.logo} />
      <h2>{t('로그인')}</h2>
      <input
        type="text"
        placeholder={t('아이디')}
        style={styles.input}
        onChange={(e) => setUserId(e.target.value)}
      />
      <input
        type="password"
        placeholder={t('비밀번호')}
        style={styles.input}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin} style={styles.button}>{t('로그인')}</button>
      <button onClick={goToRegister} style={styles.subButton}>{t('신규 회원가입')}</button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 400,
    margin: '60px auto',
    textAlign: 'center',
    padding: 20,
    border: '1px solid #ccc',
    borderRadius: 12,
    backgroundColor: '#f9f9f9'
  },
  logo: {
    width: 140,
    marginBottom: 20
  },
  input: {
    width: '90%',
    padding: 10,
    margin: '10px 0',
    borderRadius: 6,
    border: '1px solid #aaa'
  },
  button: {
    padding: 10,
    width: '95%',
    marginTop: 10,
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: 6
  },
  subButton: {
    padding: 10,
    width: '95%',
    marginTop: 10,
    backgroundColor: '#6c757d',
    color: '#fff',
    border: 'none',
    borderRadius: 6
  }
};

export default Login;
