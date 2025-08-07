import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import axios from 'axios';

const Register = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    userId: '',
    country: '',
    referral: '',
    phone: '',
    zip: '',
    address: ''
  });

  const handleChange = (field, value) => {
    setForm({ ...form, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post('http://localhost:5000/api/register', form);
      alert('회원가입 성공');
      navigate('/bluetooth');
    } catch (err) {
      alert('회원가입 실패: ' + err.message);
    }
  };

  return (
    <div style={styles.container}>
      <h2>{t('회원가입')}</h2>
      <input placeholder={t('이름')} style={styles.input} onChange={(e) => handleChange('name', e.target.value)} />
      <input placeholder={t('아이디')} style={styles.input} onChange={(e) => handleChange('userId', e.target.value)} />
      <input placeholder={t('국가')} style={styles.input} onChange={(e) => handleChange('country', e.target.value)} />
      <input placeholder={t('추천인')} style={styles.input} onChange={(e) => handleChange('referral', e.target.value)} />
      <input placeholder={t('전화번호')} style={styles.input} onChange={(e) => handleChange('phone', e.target.value)} />
      <input placeholder={t('우편번호')} style={styles.input} onChange={(e) => handleChange('zip', e.target.value)} />
      <input placeholder={t('주소')} style={styles.input} onChange={(e) => handleChange('address', e.target.value)} />
      <button style={styles.button} onClick={handleSubmit}>{t('회원가입 버튼')}</button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 500,
    margin: '40px auto',
    padding: 20,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    textAlign: 'center'
  },
  input: {
    width: '90%',
    padding: 10,
    margin: '8px 0',
    borderRadius: 6,
    border: '1px solid #ccc'
  },
  button: {
    marginTop: 10,
    padding: 10,
    width: '95%',
    backgroundColor: '#28a745',
    color: '#fff',
    border: 'none',
    borderRadius: 6
  }
};

export default Register;
